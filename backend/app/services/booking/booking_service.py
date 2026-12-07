"""bookAppointment → book → checkAvailability (sequence 5.4.6; state machine 5.5: requested →
pending confirmation, or slot unavailable). Only a patient books; the doctor must be verified and
active; the slot must be offered by the clinic hours (D4), in the future and inside the window; it
must be free for the doctor, and the patient must not hold another active appointment at the same
time (decided 6 Dec 2026). The patient's and the doctor's rows are locked while the booking is
saved, so two people racing for one slot cannot both get it. Reschedule (D5) uses the same steps."""
from datetime import date

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.errors import ApiError
from app.models import Appointment, AppUser, Doctor, Patient
from app.schemas.booking import BookedOut, BookIn
from app.services import id_service
from app.services.booking import availability, slots
from app.services.booking.directory_service import bookable_doctor


def check_offered(day: date, slot: str) -> None:
    if not slots.offered(day, slot):
        raise ApiError(422, "SLOT_NOT_OFFERED", "This time cannot be booked. Pick another time.")


def lock_people(db: Session, user: AppUser, doctor_id: str) -> str:
    """Locks the patient's and the doctor's rows, always in this order, and returns the patient ID."""
    patient_id = db.scalar(select(Patient.patient_id).where(Patient.user_id == user.user_id).with_for_update())
    db.execute(select(Doctor.doctor_id).where(Doctor.doctor_id == doctor_id).with_for_update())
    return patient_id


def _patient_clash(db: Session, patient_id: str, day: date, slot: str) -> bool:
    return db.scalar(
        select(Appointment.appointment_id).where(
            Appointment.patient_id == patient_id,
            Appointment.appointment_date == day,
            Appointment.time_slot == slot,
            Appointment.status.in_(availability.ACTIVE),
        )
    ) is not None


def create(db: Session, patient_id: str, doctor_id: str, day: date, slot: str, reason: str | None) -> Appointment:
    """checkAvailability, then the new PENDING appointment (not committed). Rolls back on a clash."""
    # The patient's own clash first, so re-booking their own slot is not reported as taken by someone else.
    if _patient_clash(db, patient_id, day, slot):
        db.rollback()
        raise ApiError(409, "PATIENT_CLASH", f"You already have an appointment at {slot} on this day.")
    if not availability.check_availability(db, doctor_id, day, slot):
        db.rollback()
        raise ApiError(409, "SLOT_TAKEN", f"{slot} was just booked. Pick another time.")
    appointment = Appointment(
        appointment_id=id_service.next_id(db, Appointment.appointment_id, id_service.APPOINTMENT),
        patient_id=patient_id,
        doctor_id=doctor_id,
        appointment_date=day,
        time_slot=slot,
        reason=reason,
        status="PENDING",
    )
    db.add(appointment)
    return appointment


def booked(appointment: Appointment, doctor_name: str) -> BookedOut:
    return BookedOut(
        appointment_id=appointment.appointment_id,
        doctor_id=appointment.doctor_id,
        doctor_name=doctor_name,
        appointment_date=appointment.appointment_date,
        time_slot=appointment.time_slot,
        status=appointment.status,
    )


def book(db: Session, user: AppUser, booking: BookIn) -> BookedOut:
    _, doctor_name = bookable_doctor(db, booking.doctor_id)
    check_offered(booking.appointment_date, booking.time_slot)
    patient_id = lock_people(db, user, booking.doctor_id)
    appointment = create(db, patient_id, booking.doctor_id, booking.appointment_date, booking.time_slot, booking.reason)
    db.commit()
    return booked(appointment, doctor_name)
