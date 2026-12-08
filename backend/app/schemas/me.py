"""The signed-in user's own account (User in class diagram 5.3) and the profile they may edit
(UC-03, sequence 5.4.3). Only ERD fields; email, role, status and the PMDC number are not editable."""
from datetime import datetime

from pydantic import BaseModel, ConfigDict, field_validator

from app.schemas import fields


class PatientProfileOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    patient_id: str
    age: int | None
    gender: str | None
    contact_no: str | None
    medical_history: str | None


class DoctorProfileOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    doctor_id: str
    specialization: str | None
    license_no: str | None


class MeOut(BaseModel):
    user_id: str
    full_name: str
    email: str
    role: str
    account_status: str
    created_at: datetime
    patient: PatientProfileOut | None = None
    doctor: DoctorProfileOut | None = None


class ProfileIn(BaseModel):
    """PATCH body: only the fields sent are changed. Unknown fields (email, license_no ...) are refused."""

    model_config = ConfigDict(extra="forbid")

    full_name: str | None = None
    _name = field_validator("full_name")(fields.check_name)


class PatientProfileIn(ProfileIn):
    age: int | None = None
    gender: str | None = None
    contact_no: str | None = None
    medical_history: str | None = None

    _age = field_validator("age")(fields.check_age)
    _gender = field_validator("gender")(fields.check_gender)
    _phone = field_validator("contact_no")(fields.check_phone)
    _history = field_validator("medical_history")(fields.clean_history)


class DoctorProfileIn(ProfileIn):
    specialization: str | None = None
    _specialization = field_validator("specialization")(fields.check_specialization)


class PasswordChangeIn(BaseModel):
    current_password: str
    new_password: str

    _new = field_validator("new_password")(fields.check_password)
