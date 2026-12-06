"""The patient's appointments (pat-Appointments PAT-30; UC-06). "Past" is derived from the date (state
machine 5.5 has no "completed" state). The detail page, cancelling and the doctor's side come with
F12."""
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Appointment, AppUser, Doctor, Patient
from app.schemas.booking import AppointmentRow
from app.services import clock


def patient_appointments(db: Session, user: AppUser) -> list[AppointmentRow]:
    rows = db.execute(
        select(Appointment, AppUser.full_name)
        .join(Patient, Patient.patient_id == Appointment.patient_id)
        .join(Doctor, Doctor.doctor_id == Appointment.doctor_id)
        .join(AppUser, AppUser.user_id == Doctor.user_id)
        .where(Patient.user_id == user.user_id)
        .order_by(Appointment.appointment_date, Appointment.time_slot)
    ).all()
    today = clock.today()
    return [
        AppointmentRow(
            appointment_id=appointment.appointment_id,
            doctor_id=appointment.doctor_id,
            doctor_name=doctor_name,
            appointment_date=appointment.appointment_date,
            time_slot=appointment.time_slot,
            status=appointment.status,
            past=appointment.appointment_date < today,
        )
        for appointment, doctor_name in rows
    ]
