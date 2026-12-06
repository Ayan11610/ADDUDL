"""checkAvailability (sequence 5.4.6): a slot is free when no PENDING or CONFIRMED appointment of
that doctor uses it (state machine 5.5: cancelled appointments free their slot)."""
from collections import defaultdict
from datetime import date

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Appointment
from app.services.booking import slots

ACTIVE = ("PENDING", "CONFIRMED")


def taken(db: Session, doctor_ids: list[str], first: date, last: date) -> dict[str, set[tuple[date, str]]]:
    """Doctor ID → the (day, time) slots their active appointments use between first and last."""
    rows = db.execute(
        select(Appointment.doctor_id, Appointment.appointment_date, Appointment.time_slot).where(
            Appointment.doctor_id.in_(doctor_ids),
            Appointment.status.in_(ACTIVE),
            Appointment.appointment_date.between(first, last),
        )
    ).all()
    result: dict[str, set[tuple[date, str]]] = defaultdict(set)
    for doctor_id, day, slot in rows:
        result[doctor_id].add((day, slot))
    return result


def check_availability(db: Session, doctor_id: str, day: date, slot: str) -> bool:
    return (day, slot) not in taken(db, [doctor_id], day, day)[doctor_id]


def window_slots(used: set[tuple[date, str]]) -> list[tuple[date, list[tuple[str, bool]]]]:
    """Every bookable day in the window with its offered slots and whether each is free."""
    days = []
    for day in slots.window_days():
        offered = [slot for slot in slots.day_slots(day) if not slots.is_past(day, slot)]
        if offered:
            days.append((day, [(slot, (day, slot) not in used) for slot in offered]))
    return days


def has_free_slot(used: set[tuple[date, str]]) -> bool:
    return any(free for _, day in window_slots(used) for _, free in day)
