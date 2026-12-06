"""Dashboards (SRDS 2.4, SFR-020): the Phase 1 figures each role's landing page shows. AI results,
reviews and reports are added in the 8th semester."""
from datetime import date, datetime

from pydantic import BaseModel


class AppointmentRow(BaseModel):
    appointment_id: str
    name: str
    appointment_date: date
    time_slot: str
    status: str


class ActivityRow(BaseModel):
    """One line of PAT-01 Recent activity: a screening (with its risk level; empty while evaluation
    is deferred), an upload or a past consultation."""

    kind: str
    at: datetime | date
    risk_level: str | None = None


class PatientDashboardOut(BaseModel):
    is_new: bool
    screening_done: bool
    scan_uploaded: bool
    latest_risk_level: str | None
    next_visit: date | None
    upcoming: list[AppointmentRow]
    activity: list[ActivityRow]


class DoctorDashboardOut(BaseModel):
    todays_appointments: int
    patients: int
    today: list[AppointmentRow]


class PendingDoctorRow(BaseModel):
    doctor_id: str
    full_name: str
    specialization: str | None


class MonthCount(BaseModel):
    month: date
    scans: int


class AdminDashboardOut(BaseModel):
    users: int
    users_this_week: int
    doctors: int
    pending_verifications: int
    scans_per_month: list[MonthCount]
    pending: list[PendingDoctorRow]
