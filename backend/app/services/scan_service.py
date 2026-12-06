"""MRI upload (UC-07, SFR-006; sequence 5.4.7, state machine 5.5: upload → scan validation → scan
stored, or upload rejected and nothing kept). Patients upload for themselves; a doctor uploads for
their own patient (D11). The upload gate (docs/DATASET.md): only for a patient whose latest screening
recommends an MRI, while MRI_UPLOAD_REQUIRES_FLAGGED_SCREENING is on. file_size is in bytes."""
import uuid

from sqlalchemy import exists, select
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.errors import ApiError
from app.core.supabase import supabase_client
from app.models import Appointment, AppUser, CognitiveScreening, Doctor, MRIScan, Patient
from app.schemas.scans import GateOut, PatientChoice, UploadOut
from app.services import clock, id_service
from app.services.scan_validation import ScanRejected, check_size, validate_scan

CONTENT_TYPES = {"PNG": "image/png", "JPEG": "image/jpeg"}
EXTENSIONS = {"PNG": "png", "JPEG": "jpg"}
GATE_MESSAGES = {
    "SCREENING_REQUIRED": "Take the screening first. An MRI upload opens when the screening recommends one.",
    "SCREENING_NOT_FLAGGED": "The latest screening did not recommend an MRI.",
}


def _doctor_id(db: Session, user: AppUser) -> str:
    return db.scalar(select(Doctor.doctor_id).where(Doctor.user_id == user.user_id))


def _doctors_patients(db: Session, user: AppUser):
    # D11: a doctor's patient has at least one CONFIRMED appointment with that doctor.
    confirmed = exists().where(
        Appointment.patient_id == Patient.patient_id,
        Appointment.doctor_id == _doctor_id(db, user),
        Appointment.status == "CONFIRMED",
    )
    return select(Patient.patient_id, AppUser.full_name).join(AppUser, AppUser.user_id == Patient.user_id).where(confirmed)


def upload_patients(db: Session, user: AppUser) -> list[PatientChoice]:
    rows = db.execute(_doctors_patients(db, user).order_by(AppUser.full_name)).all()
    return [PatientChoice(patient_id=pid, full_name=name) for pid, name in rows]


def _patient_for(db: Session, user: AppUser, patient_id: str | None) -> str:
    if user.role == "PATIENT":
        return db.scalar(select(Patient.patient_id).where(Patient.user_id == user.user_id))
    if not patient_id or db.execute(
        _doctors_patients(db, user).where(Patient.patient_id == patient_id)
    ).first() is None:
        raise ApiError(403, "NOT_YOUR_PATIENT", "You can only upload scans for your own patients.")
    return patient_id


def gate(db: Session, patient_id: str) -> GateOut:
    if not get_settings().mri_upload_requires_flagged_screening:
        return GateOut(allowed=True, reason=None)
    latest = db.scalar(
        select(CognitiveScreening.mri_recommended)
        .where(CognitiveScreening.patient_id == patient_id)
        .order_by(CognitiveScreening.screened_at.desc())
        .limit(1)
    )
    if latest is True:
        return GateOut(allowed=True, reason=None)
    # No screening at all, or the latest one has no MRI recommendation (or is still being evaluated).
    reason = "SCREENING_REQUIRED" if latest is None and not _has_screening(db, patient_id) else "SCREENING_NOT_FLAGGED"
    return GateOut(allowed=False, reason=reason)


def _has_screening(db: Session, patient_id: str) -> bool:
    return db.scalar(select(exists().where(CognitiveScreening.patient_id == patient_id)))


def gate_for(db: Session, user: AppUser, patient_id: str | None) -> GateOut:
    return gate(db, _patient_for(db, user, patient_id))


def upload(db: Session, user: AppUser, patient_id: str | None, data: bytes, filename: str, size: int) -> UploadOut:
    patient_id = _patient_for(db, user, patient_id)
    allowed = gate(db, patient_id)
    if not allowed.allowed:
        raise ApiError(403, allowed.reason, GATE_MESSAGES[allowed.reason])
    try:
        check_size(size)
        file_format = validate_scan(data, filename)
    except ScanRejected as rejected:
        # State machine 5.5: a rejected upload is not stored.
        raise ApiError(422, rejected.code, rejected.message, {"step": rejected.step}) from None

    path = f"{patient_id}/{uuid.uuid4().hex}.{EXTENSIONS[file_format]}"
    bucket = get_settings().storage_bucket
    with supabase_client() as client:
        stored = client.post(
            f"/storage/v1/object/{bucket}/{path}",
            content=data,
            headers={"Content-Type": CONTENT_TYPES[file_format]},
        )
        if stored.status_code >= 300:
            raise ApiError(502, "STORAGE_FAILED", "The scan could not be stored. Try again.")
        scan = MRIScan(
            scan_id=id_service.next_id(db, MRIScan.scan_id, id_service.SCAN),
            patient_id=patient_id,
            uploaded_by=user.user_id,
            file_path=path,
            file_format=file_format,
            file_size=float(len(data)),
            scan_status="UPLOADED",
            uploaded_at=clock.now(),
        )
        try:
            db.add(scan)
            db.commit()
        except Exception:
            db.rollback()
            client.delete(f"/storage/v1/object/{bucket}/{path}")
            raise
    return UploadOut(scan_id=scan.scan_id, file_size=scan.file_size, file_format=file_format)
