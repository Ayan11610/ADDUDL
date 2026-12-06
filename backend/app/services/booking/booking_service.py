"""bookAppointment → book → checkAvailability (sequence 5.4.6; state machine 5.5: requested →
pending confirmation, or slot unavailable). Only a patient books; the doctor must be verified and
active; the slot must be offered by the clinic hours (D4), in the future and inside the window; it
must be free for the doctor, and the patient must not hold another active appointment at the same
time (decided 6 Dec 2026). The patient's and the doctor's rows are locked while the booking is
saved, so two people racing for one slot cannot both get it."""
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.errors import ApiError
from app.models import Appointment, AppUser, Doctor, Patient
from app.schemas.booking import BookedOut, BookIn
from app.services import id_service
from app.services.booking import availability, slots
from app.services.booking.directory_service import bookable_doctor


def _patient_clash(db: Session, patient_id: str, booking: BookIn) -> bool:
    return db.scalar(
        select(Appointment.appointment_id).where(
            Appointment.patient_id == patient_id,
            Appointment.appointment_date == booking.appointment_date,
            Appointment.time_slot == booking.time_slot,
            Appointment.status.in_(availability.ACTIVE),
        )
    ) is not None


def book(db: Session, user: AppUser, booking: BookIn) -> BookedOut:
    _, doctor_name = bookable_doctor(db, booking.doctor_id)
    if not slots.offered(booking.appointment_date, booking.time_slot):
        raise ApiError(422, "SLOT_NOT_OFFERED", "This time cannot be booked. Pick another time.")

    # Lock order: patient, then doctor, the same for every booking.
    patient_id = db.scalar(select(Patient.patient_id).where(Patient.user_id == user.user_id).with_for_update())
    db.execute(select(Doctor.doctor_id).where(Doctor.doctor_id == booking.doctor_id).with_for_update())

    # The patient's own clash first, so re-booking their own slot is not reported as taken by someone else.
    if _patient_clash(db, patient_id, booking):
        db.rollback()
        raise ApiError(409, "PATIENT_CLASH", f"You already have an appointment at {booking.time_slot} on this day.")
    if not availability.check_availability(db, booking.doctor_id, booking.appointment_date, booking.time_slot):
        db.rollback()
        raise ApiError(409, "SLOT_TAKEN", f"{booking.time_slot} was just booked. Pick another time.")

    appointment = Appointment(
        appointment_id=id_service.next_id(db, Appointment.appointment_id, id_service.APPOINTMENT),
        patient_id=patient_id,
        doctor_id=booking.doctor_id,
        appointment_date=booking.appointment_date,
        time_slot=booking.time_slot,
        reason=booking.reason,
        status="PENDING",
    )
    db.add(appointment)
    db.commit()
    return BookedOut(
        appointment_id=appointment.appointment_id,
        doctor_id=booking.doctor_id,
        doctor_name=doctor_name,
        appointment_date=appointment.appointment_date,
        time_slot=appointment.time_slot,
        status=appointment.status,
    )
