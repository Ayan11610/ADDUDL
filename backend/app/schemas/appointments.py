"""Appointments (UC-06, SFR-012): list rows, the detail page with its "Linked" card, and a reschedule."""
from datetime import date, datetime

from pydantic import BaseModel, Field


class AppointmentRow(BaseModel):
    """A row of the patient's (PAT-30) or the doctor's (DOC-04, DOC-06) list and of the calendar
    (DOC-05). past: the date is before today."""

    appointment_id: str
    doctor_id: str
    doctor_name: str
    patient_id: str
    patient_name: str
    appointment_date: date
    time_slot: str
    status: str
    past: bool


class LinkedScreening(BaseModel):
    screening_id: str
    risk_level: str | None
    screened_at: datetime


class LinkedScan(BaseModel):
    scan_id: str
    uploaded_at: datetime


class LinkedOut(BaseModel):
    """The patient's latest screening and scan (PAT-37, DOC-07). The AI result row is 8th semester."""

    screening: LinkedScreening | None
    scan: LinkedScan | None


class AppointmentDetail(AppointmentRow):
    """linked is None for a doctor whose patient this is not yet (D11: no CONFIRMED appointment)."""

    end_time: str
    reason: str | None
    linked: LinkedOut | None


class RescheduleIn(BaseModel):
    """The new day and time with the same doctor (pat-Reschedule PAT-38; D5)."""

    appointment_date: date
    time_slot: str = Field(pattern=r"^\d{2}:\d{2}$")
