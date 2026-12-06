"""Find a doctor and booking (UC-06, SFR-012): doctor cards, the profile, slots and a booking."""
from datetime import date

from pydantic import BaseModel, Field, field_validator


class DoctorCard(BaseModel):
    doctor_id: str
    full_name: str
    specialization: str | None
    available: bool


class SlotOut(BaseModel):
    time: str
    free: bool


class DayOut(BaseModel):
    date: date
    slots: list[SlotOut]


class DoctorProfile(BaseModel):
    doctor_id: str
    full_name: str
    specialization: str | None
    license_no: str | None
    next_slots: list[DayOut]


class BookIn(BaseModel):
    """bookAppointment(doctorId, date, timeSlot) with the patient's reason (sequence 5.4.6)."""

    doctor_id: str
    appointment_date: date
    time_slot: str = Field(pattern=r"^\d{2}:\d{2}$")
    reason: str | None = Field(default=None, max_length=500)

    @field_validator("reason")
    @classmethod
    def blank_is_none(cls, value: str | None) -> str | None:
        return value.strip() or None if value else None


class BookedOut(BaseModel):
    appointment_id: str
    doctor_id: str
    doctor_name: str
    appointment_date: date
    time_slot: str
    status: str


class AppointmentRow(BaseModel):
    """A row of the patient's appointment list (PAT-30). past: the date is before today."""

    appointment_id: str
    doctor_id: str
    doctor_name: str
    appointment_date: date
    time_slot: str
    status: str
    past: bool
