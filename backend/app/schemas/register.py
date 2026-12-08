"""Registration input (UC-02, SFR-001). Fields follow the ERD and D3; the rules live in fields.py."""
from pydantic import BaseModel, ValidationInfo, field_validator

from app.schemas import fields


class AccountIn(BaseModel):
    """Step 1 of both forms: the User attributes (class diagram 5.3)."""

    full_name: str
    email: str
    password: str

    _name = field_validator("full_name")(fields.check_name)
    _email = field_validator("email")(fields.check_email)

    @field_validator("password")
    @classmethod
    def check_password(cls, value: str, info: ValidationInfo) -> str:
        fields.check_password(value)
        # email is validated first (field order); skip the comparison when it was invalid.
        if "email" in info.data:
            fields.check_not_email(value, info.data["email"])
        return value


class PatientRegisterIn(AccountIn):
    age: int
    gender: str
    contact_no: str
    medical_history: str | None = None

    _age = field_validator("age")(fields.check_age)
    _gender = field_validator("gender")(fields.check_gender)
    _phone = field_validator("contact_no")(fields.check_phone)
    _history = field_validator("medical_history")(fields.clean_history)


class DoctorRegisterIn(AccountIn):
    license_no: str
    specialization: str

    _license = field_validator("license_no")(fields.check_license)
    _specialization = field_validator("specialization")(fields.check_specialization)


class RegisterOut(BaseModel):
    email: str
    role: str
    account_status: str
