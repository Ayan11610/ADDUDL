"""Appointment lists and detail (UC-06, SFR-012; sequence 5.4.6). A patient sees their own
appointments, a doctor the ones booked with them. "Past" is derived from the date (state machine 5.5
has no "completed" state). "Linked" on the detail page reads the patient's latest screening and scan
from their own tables; a doctor sees them only for their own patient (D11), as everywhere else."""
from sqlalchemy import select
from sqlalchemy.orm import Session, aliased

from app.core.errors import ApiError
from app.models import Appointment, AppUser, CognitiveScreening, Doctor, MRIScan, Patient
from app.schemas.appointments import AppointmentDetail, AppointmentRow, LinkedOut, LinkedScan, LinkedScreening
from app.services import clock
from app.services.booking import slots
from app.services.scan_service import doctors_patients

PatientUser = aliased(AppUser)
DoctorUser = aliased(AppUser)


def _visible(user: AppUser):
    """The caller's appointments with both people's names."""
    owner = Patient.user_id if user.role == "PATIENT" else Doctor.user_id
    return (
        select(Appointment, PatientUser.full_name, DoctorUser.full_name)
        .join(Patient, Patient.patient_id == Appointment.patient_id)
        .join(PatientUser, PatientUser.user_id == Patient.user_id)
        .join(Doctor, Doctor.doctor_id == Appointment.doctor_id)
        .join(DoctorUser, DoctorUser.user_id == Doctor.user_id)
        .where(owner == user.user_id)
    )


def _fields(appointment: Appointment, patient_name: str, doctor_name: str) -> dict:
    return {
        "appointment_id": appointment.appointment_id,
        "doctor_id": appointment.doctor_id,
        "doctor_name": doctor_name,
        "patient_id": appointment.patient_id,
        "patient_name": patient_name,
        "appointment_date": appointment.appointment_date,
        "time_slot": appointment.time_slot,
        "status": appointment.status,
        "past": appointment.appointment_date < clock.today(),
    }


def list_appointments(db: Session, user: AppUser) -> list[AppointmentRow]:
    rows = db.execute(_visible(user).order_by(Appointment.appointment_date, Appointment.time_slot)).all()
    return [AppointmentRow(**_fields(*row)) for row in rows]


def _linked(db: Session, user: AppUser, patient_id: str) -> LinkedOut | None:
    if user.role == "DOCTOR" and db.execute(
        doctors_patients(db, user).where(Patient.patient_id == patient_id)
    ).first() is None:
        return None
    screening = db.execute(
        select(CognitiveScreening.screening_id, CognitiveScreening.risk_level, CognitiveScreening.screened_at)
        .where(CognitiveScreening.patient_id == patient_id)
        .order_by(CognitiveScreening.screened_at.desc())
        .limit(1)
    ).first()
    scan = db.execute(
        select(MRIScan.scan_id, MRIScan.uploaded_at)
        .where(MRIScan.patient_id == patient_id)
        .order_by(MRIScan.uploaded_at.desc(), MRIScan.scan_id.desc())
        .limit(1)
    ).first()
    return LinkedOut(
        screening=LinkedScreening(**screening._mapping) if screening else None,
        scan=LinkedScan(**scan._mapping) if scan else None,
    )


def detail(db: Session, user: AppUser, appointment_id: str) -> AppointmentDetail:
    if db.get(Appointment, appointment_id) is None:
        raise ApiError(404, "APPOINTMENT_NOT_FOUND", "This appointment does not exist.")
    row = db.execute(_visible(user).where(Appointment.appointment_id == appointment_id)).first()
    if row is None:
        raise ApiError(403, "NOT_YOUR_APPOINTMENT", "You do not have access to this appointment.")
    appointment = row[0]
    return AppointmentDetail(
        **_fields(*row),
        end_time=slots.end_of(appointment.time_slot),
        reason=appointment.reason,
        linked=_linked(db, user, appointment.patient_id),
    )
