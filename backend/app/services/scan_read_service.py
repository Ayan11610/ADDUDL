"""MRI scan list, details and image (UC-07, SFR-008). A patient sees their own scans; a doctor sees
their patients' scans (D11). Images are streamed through the backend from the private bucket, never
by public URL (module 11). Admins have no access."""
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.errors import ApiError
from app.core.supabase import supabase_client
from app.models import AppUser, MRIScan, Patient
from app.schemas.scans import ScanOut
from app.services.scan_service import CONTENT_TYPES, EXTENSIONS, doctors_patients


def _visible_patients(db: Session, user: AppUser):
    if user.role == "PATIENT":
        return select(Patient.patient_id, AppUser.full_name).join(AppUser, AppUser.user_id == Patient.user_id).where(
            Patient.user_id == user.user_id
        )
    return doctors_patients(db, user)


def _rows(db: Session, user: AppUser):
    patients = _visible_patients(db, user).subquery()
    return select(MRIScan, patients.c.full_name).join(patients, patients.c.patient_id == MRIScan.patient_id)


def _out(scan: MRIScan, patient_name: str) -> ScanOut:
    return ScanOut(
        scan_id=scan.scan_id,
        patient_id=scan.patient_id,
        patient_name=patient_name,
        uploaded_at=scan.uploaded_at,
        file_format=scan.file_format,
        file_size=scan.file_size,
        scan_status=scan.scan_status,
    )


def list_scans(db: Session, user: AppUser, patient_id: str | None = None) -> list[ScanOut]:
    """patient_id: one patient's scans, for the Scans tab of the doctor's patient profile (DOC-19)."""
    statement = _rows(db, user)
    if patient_id:
        if db.execute(_visible_patients(db, user).where(Patient.patient_id == patient_id)).first() is None:
            raise ApiError(403, "NOT_YOUR_PATIENT", "You can only open your own patients.")
        statement = statement.where(MRIScan.patient_id == patient_id)
    rows = db.execute(statement.order_by(MRIScan.uploaded_at.desc(), MRIScan.scan_id.desc())).all()
    return [_out(scan, name) for scan, name in rows]


def _readable(db: Session, user: AppUser, scan_id: str) -> tuple[MRIScan, str]:
    if db.get(MRIScan, scan_id) is None:
        raise ApiError(404, "SCAN_NOT_FOUND", "This scan does not exist.")
    row = db.execute(_rows(db, user).where(MRIScan.scan_id == scan_id)).first()
    if row is None:
        raise ApiError(403, "SCAN_FORBIDDEN", "You do not have access to this scan.")
    return row[0], row[1]


def detail(db: Session, user: AppUser, scan_id: str) -> ScanOut:
    return _out(*_readable(db, user, scan_id))


def image(db: Session, user: AppUser, scan_id: str) -> tuple[bytes, str, str]:
    """Returns the file, its content type and a download name such as A-1001.png."""
    scan, _ = _readable(db, user, scan_id)
    with supabase_client() as client:
        stored = client.get(f"/storage/v1/object/{get_settings().storage_bucket}/{scan.file_path}")
    if stored.status_code != 200:
        raise ApiError(502, "STORAGE_FAILED", "The scan image could not be loaded. Try again.")
    return stored.content, CONTENT_TYPES[scan.file_format], f"{scan.scan_id}.{EXTENSIONS[scan.file_format]}"
