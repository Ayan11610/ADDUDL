"""A doctor's patients (SRDS 2.4, SFR-022; DOC-10, DOC-12): the list and the patient profile."""
from datetime import date

from pydantic import BaseModel

from app.schemas.dashboard import ActivityRow


class PatientRow(BaseModel):
    """last_visit: the latest past CONFIRMED appointment with this doctor (decided 7 Dec 2026)."""

    patient_id: str
    full_name: str
    age: int | None
    last_visit: date | None


class PatientPageOut(BaseModel):
    items: list[PatientRow]
    total: int
    page: int
    page_size: int


class PatientProfileOut(BaseModel):
    """visits: past CONFIRMED appointments with this doctor; recent: screenings, uploads and those
    visits, newest first (decided 7 Dec 2026)."""

    patient_id: str
    full_name: str
    email: str
    gender: str | None
    age: int | None
    contact_no: str | None
    screening_done: bool
    latest_risk_level: str | None
    scans: int
    visits: int
    recent: list[ActivityRow]
