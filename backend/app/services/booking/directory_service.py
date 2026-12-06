"""Find a doctor (UC-06, PAT-32, PUB-06) and the doctor profile (PAT-33): verified doctors with an
active account only. "Available" means a free slot in the booking window (D4). The ERD stores only
name, specialization and licence number, so city, hospital, experience and fee are not offered."""
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.errors import ApiError
from app.models import AppUser, Doctor
from app.schemas.booking import DayOut, DoctorCard, DoctorProfile, SlotOut
from app.services.booking import availability, slots

NEXT_DAYS = 3


def _bookable():
    return (
        select(Doctor, AppUser.full_name)
        .join(AppUser, AppUser.user_id == Doctor.user_id)
        .where(Doctor.is_verified.is_(True), AppUser.account_status == "ACTIVE")
    )


def _taken_for(db: Session, doctor_ids: list[str]):
    first, last = slots.window()
    return availability.taken(db, doctor_ids, first, last)


def list_doctors(db: Session, query: str | None, specialization: str | None) -> list[DoctorCard]:
    statement = _bookable().order_by(AppUser.full_name)
    if query and query.strip():
        statement = statement.where(AppUser.full_name.ilike(f"%{query.strip()}%"))
    if specialization:
        statement = statement.where(func.lower(Doctor.specialization) == specialization.lower())
    rows = db.execute(statement).all()
    used = _taken_for(db, [doctor.doctor_id for doctor, _ in rows])
    return [
        DoctorCard(
            doctor_id=doctor.doctor_id,
            full_name=name,
            specialization=doctor.specialization,
            available=availability.has_free_slot(used[doctor.doctor_id]),
        )
        for doctor, name in rows
    ]


def specializations(db: Session) -> list[str]:
    statement = _bookable().with_only_columns(Doctor.specialization).where(Doctor.specialization.is_not(None)).distinct()
    return sorted(value for value in db.scalars(statement) if value.strip())


def bookable_doctor(db: Session, doctor_id: str) -> tuple[Doctor, str]:
    row = db.execute(_bookable().where(Doctor.doctor_id == doctor_id)).first()
    if row is None:
        raise ApiError(404, "DOCTOR_NOT_FOUND", "This doctor is not available for booking.")
    return row[0], row[1]


def _days(db: Session, doctor_id: str) -> list[DayOut]:
    return [
        DayOut(date=day, slots=[SlotOut(time=slot, free=free) for slot, free in day_slots])
        for day, day_slots in availability.window_slots(_taken_for(db, [doctor_id])[doctor_id])
    ]


def profile(db: Session, doctor_id: str) -> DoctorProfile:
    doctor, name = bookable_doctor(db, doctor_id)
    free_days = [
        DayOut(date=day.date, slots=[slot for slot in day.slots if slot.free])
        for day in _days(db, doctor_id)
    ]
    return DoctorProfile(
        doctor_id=doctor.doctor_id,
        full_name=name,
        specialization=doctor.specialization,
        license_no=doctor.license_no,
        next_slots=[day for day in free_days if day.slots][:NEXT_DAYS],
    )


def doctor_slots(db: Session, doctor_id: str) -> list[DayOut]:
    bookable_doctor(db, doctor_id)
    return _days(db, doctor_id)
