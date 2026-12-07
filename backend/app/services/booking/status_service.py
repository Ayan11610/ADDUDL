"""Appointment status changes (UC-06, sequence 5.4.6; state machine 5.5). Only these transitions
exist: PENDING → CONFIRMED by the appointment's doctor (confirmAppointment → confirm), and PENDING or
CONFIRMED → CANCELLED by its patient (cancelAppointment → cancel). No decline, completion or doctor
cancel. Reschedule (D5, decided 7 Dec 2026) is cancel() and book() in one transaction: the old
appointment is cancelled and a new PENDING one is made for the new slot with the same doctor and
reason; if the new slot cannot be booked, nothing changes. Appointments whose date has passed can no
longer be changed. The appointment row is locked while it changes, so a confirm and a cancel cannot
cross."""
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.errors import ApiError
from app.models import Appointment, AppUser, Doctor, Patient
from app.schemas.appointments import RescheduleIn
from app.schemas.booking import BookedOut
from app.services import clock
from app.services.booking import availability
from app.services.booking.booking_service import booked, check_offered, create, lock_people
from app.services.booking.directory_service import bookable_doctor

# The role's own row, its key and the appointment column pointing to it.
_OWNER = {
    "PATIENT": (Patient.patient_id, Patient.user_id, Appointment.patient_id),
    "DOCTOR": (Doctor.doctor_id, Doctor.user_id, Appointment.doctor_id),
}
_REFUSED = {
    "confirm": "This appointment can no longer be accepted.",
    "cancel": "This appointment is already cancelled.",
    "reschedule": "This appointment is cancelled and cannot be moved.",
}


def _locked(db: Session, user: AppUser, appointment_id: str, action: str, allowed: tuple[str, ...]) -> Appointment:
    """The caller's own appointment, locked, in a state the action may leave from."""
    if db.get(Appointment, appointment_id) is None:
        raise ApiError(404, "APPOINTMENT_NOT_FOUND", "This appointment does not exist.")
    key, owner, column = _OWNER[user.role]
    appointment = db.scalar(
        select(Appointment)
        .join(key.class_, key == column)
        .where(Appointment.appointment_id == appointment_id, owner == user.user_id)
        .with_for_update(of=Appointment)
    )
    if appointment is None:
        db.rollback()
        raise ApiError(403, "NOT_YOUR_APPOINTMENT", "You do not have access to this appointment.")
    if appointment.status not in allowed:
        db.rollback()
        raise ApiError(409, "INVALID_TRANSITION", _REFUSED[action])
    if appointment.appointment_date < clock.today():
        db.rollback()
        raise ApiError(409, "APPOINTMENT_PAST", "This appointment has already taken place.")
    return appointment


def confirm(db: Session, user: AppUser, appointment_id: str) -> None:
    appointment = _locked(db, user, appointment_id, "confirm", ("PENDING",))
    appointment.status = "CONFIRMED"
    db.commit()


def cancel(db: Session, user: AppUser, appointment_id: str) -> None:
    appointment = _locked(db, user, appointment_id, "cancel", availability.ACTIVE)
    appointment.status = "CANCELLED"
    db.commit()


def reschedule(db: Session, user: AppUser, appointment_id: str, body: RescheduleIn) -> BookedOut:
    # Checked once to find the doctor (the lock is released straight away), then again under the
    # booking's locks below.
    current = _locked(db, user, appointment_id, "reschedule", availability.ACTIVE)
    doctor_id, reason = current.doctor_id, current.reason
    db.rollback()
    _, doctor_name = bookable_doctor(db, doctor_id)
    check_offered(body.appointment_date, body.time_slot)

    # Same lock order as a booking (patient, doctor), then the appointment itself.
    patient_id = lock_people(db, user, doctor_id)
    old = _locked(db, user, appointment_id, "reschedule", availability.ACTIVE)
    old.status = "CANCELLED"
    db.flush()
    appointment = create(db, patient_id, doctor_id, body.appointment_date, body.time_slot, reason)
    db.commit()
    return booked(appointment, doctor_name)
