"""MRI scans (UC-07, SFR-006, SFR-008): the upload gate, the doctor's patient choice, the stored scan, and
the scan list and details."""
from datetime import datetime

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


class ScanOut(BaseModel):
    """A row of PAT-13 / the doctor's list and the details of PAT-21. file_size is in bytes."""

    scan_id: str
    patient_id: str
    patient_name: str
    uploaded_at: datetime
    file_format: str
    file_size: float
    scan_status: str
