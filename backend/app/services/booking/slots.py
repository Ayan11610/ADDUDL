"""Booking slots from the fixed clinic hours (D4). Pure functions: which days and times the clinic
offers, and which of them are still in the future and inside the booking window. Whether a slot is
free is decided by checkAvailability in booking_service."""
from datetime import date, datetime, time, timedelta

from app.core.config import get_settings
from app.services import clock


def _minutes(text: str) -> int:
    hours, minutes = text.split(":")
    return int(hours) * 60 + int(minutes)


def day_slots(day: date) -> list[str]:
    """The clinic's slot start times on a day ("09:00", "09:30" ...); none on a closed day."""
    settings = get_settings()
    if str(day.weekday()) not in settings.clinic_days.split(","):
        return []
    start, end, step = _minutes(settings.clinic_start), _minutes(settings.clinic_end), settings.slot_minutes
    return [f"{at // 60:02d}:{at % 60:02d}" for at in range(start, end - step + 1, step)]


def end_of(slot: str) -> str:
    """The slot's end time ("10:30" → "11:00"), as PAT-37 and DOC-07 write the time."""
    at = _minutes(slot) + get_settings().slot_minutes
    return f"{at // 60:02d}:{at % 60:02d}"


def window() -> tuple[date, date]:
    """First and last bookable day: today to today + the booking window."""
    today = clock.today()
    return today, today + timedelta(days=get_settings().booking_window_days)


def window_days() -> list[date]:
    first, last = window()
    return [first + timedelta(days=offset) for offset in range((last - first).days + 1)]


def is_past(day: date, slot: str) -> bool:
    start = datetime.combine(day, time.fromisoformat(slot), tzinfo=clock.PKT)
    return start <= clock.now()


def offered(day: date, slot: str) -> bool:
    """True when the clinic offers this slot, it is inside the window and has not started yet."""
    first, last = window()
    return first <= day <= last and slot in day_slots(day) and not is_past(day, slot)
