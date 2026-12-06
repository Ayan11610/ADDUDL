"""MRI upload (UC-07, SFR-006): the upload gate, the doctor's patient choice and the stored scan."""
from pydantic import BaseModel


class GateOut(BaseModel):
    """reason: SCREENING_REQUIRED or SCREENING_NOT_FLAGGED when the upload is not open (D10)."""

    allowed: bool
    reason: str | None


class PatientChoice(BaseModel):
    patient_id: str
    full_name: str


class UploadOut(BaseModel):
    scan_id: str
    file_size: float
    file_format: str
