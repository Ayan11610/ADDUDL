"""Doctor verification (UC-04 Verify Doctor, SFR-017): the application the admin reviews and the
decision. Only ERD fields: hospital, phone, documents and decision dates are not stored."""
from datetime import datetime

from pydantic import BaseModel


class ApplicationOut(BaseModel):
    doctor_id: str
    full_name: str
    email: str
    specialization: str | None
    license_no: str | None
    created_at: datetime
    account_status: str
    is_verified: bool
    # The deciding admin's name (doctor.verified_by, "Admin VERIFIES Doctor"); None while pending.
    decided_by: str | None
