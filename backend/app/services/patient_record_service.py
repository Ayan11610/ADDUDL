"""A doctor's patients (SRDS 2.4, SFR-022; DOC-10 My patients, DOC-12 patient profile). A doctor's
patient has at least one CONFIRMED appointment with that doctor (D11). A visit is a CONFIRMED
appointment with this doctor whose date has passed (no "completed" state, state machine 5.5); the
doctor never sees the patient's appointments with other doctors (decided 7 Dec 2026). The latest
result, history and reports are 8th semester."""
from sqlalchemy import exists, func, or_, select
from sqlalchemy.orm import Session

from app.core.errors import ApiError
from app.models import Appointment, AppUser, CognitiveScreening, Doctor, MRIScan, Patient
from app.schemas.dashboard import ActivityRow
from app.schemas.patients import PatientPageOut, PatientProfileOut, PatientRow
from app.services import clock

PAGE_SIZE = 20
RECENT_ROWS = 5


def _doctor_id(db: Session, user: AppUser) -> str:
    return db.scalar(select(Doctor.doctor_id).where(Doctor.user_id == user.user_id))


def _visits(doctor_id: str):
    return (
        Appointment.doctor_id == doctor_id,
        Appointment.patient_id == Patient.patient_id,
        Appointment.status == "CONFIRMED",
        Appointment.appointment_date < clock.today(),
    )


def _mine(doctor_id: str):
    # D11: at least one CONFIRMED appointment with this doctor.
    return exists().where(
        Appointment.doctor_id == doctor_id,
        Appointment.patient_id == Patient.patient_id,
        Appointment.status == "CONFIRMED",
    )


def my_patients(db: Session, user: AppUser, search: str, page: int) -> PatientPageOut:
    doctor_id = _doctor_id(db, user)
    filters = [_mine(doctor_id)]
    if search.strip():
        pattern = f"%{search.strip()}%"
        filters.append(or_(AppUser.full_name.ilike(pattern), Patient.patient_id.ilike(pattern)))
    last_visit = select(func.max(Appointment.appointment_date)).where(*_visits(doctor_id)).scalar_subquery()
    base = select(Patient, AppUser.full_name, last_visit.label("last_visit")).join(
        AppUser, AppUser.user_id == Patient.user_id
    ).where(*filters)
    total = db.scalar(select(func.count()).select_from(base.subquery()))
    rows = db.execute(
        base.order_by(last_visit.desc().nulls_last(), AppUser.full_name, Patient.patient_id)
        .offset((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
    ).all()
    items = [
        PatientRow(patient_id=patient.patient_id, full_name=name, age=patient.age, last_visit=visit)
        for patient, name, visit in rows
    ]
    return PatientPageOut(items=items, total=total, page=page, page_size=PAGE_SIZE)


def own_patient(db: Session, user: AppUser, patient_id: str) -> tuple[Patient, AppUser, str]:
    """The patient, their account and the doctor's ID; 404 if unknown, 403 if not this doctor's (D11)."""
    patient = db.get(Patient, patient_id)
    if patient is None:
        raise ApiError(404, "PATIENT_NOT_FOUND", "This patient does not exist.")
    doctor_id = _doctor_id(db, user)
    if not db.scalar(select(_mine(doctor_id)).where(Patient.patient_id == patient_id)):
        raise ApiError(403, "NOT_YOUR_PATIENT", "You can only open your own patients.")
    return patient, db.get(AppUser, patient.user_id), doctor_id


def patient_profile(db: Session, user: AppUser, patient_id: str) -> PatientProfileOut:
    patient, account, doctor_id = own_patient(db, user, patient_id)
    screenings = db.scalars(
        select(CognitiveScreening)
        .where(CognitiveScreening.patient_id == patient_id)
        .order_by(CognitiveScreening.screened_at.desc())
    ).all()
    scans = db.scalars(select(MRIScan).where(MRIScan.patient_id == patient_id)).all()
    visits = db.scalars(
        select(Appointment.appointment_date).where(*_visits(doctor_id), Patient.patient_id == patient_id)
    ).all()
    recent = (
        [ActivityRow(kind="SCREENING", at=s.screened_at, risk_level=s.risk_level) for s in screenings]
        + [ActivityRow(kind="SCAN", at=s.uploaded_at) for s in scans]
        + [ActivityRow(kind="CONSULTATION", at=day) for day in visits]
    )
    recent.sort(key=lambda row: clock.day_of(row.at), reverse=True)
    return PatientProfileOut(
        patient_id=patient.patient_id,
        full_name=account.full_name,
        email=account.email,
        gender=patient.gender,
        age=patient.age,
        contact_no=patient.contact_no,
        screening_done=bool(screenings),
        latest_risk_level=screenings[0].risk_level if screenings else None,
        scans=len(scans),
        visits=len(visits),
        recent=recent[:RECENT_ROWS],
    )
