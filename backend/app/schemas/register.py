"""Registration input (UC-02, SFR-001). Fields follow the ERD and D3; rules and messages were
decided on 5 Dec 2026 (docs/DECISIONS.md) and use the wording of the AUTH-11 board."""
import re

from pydantic import BaseModel, field_validator

EMAIL = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
PHONE_PK = re.compile(r"^\+92 ?3\d{2} ?\d{7}$")
PMDC = re.compile(r"^\d{3,6}-[A-Z]$")
GENDERS = ("Male", "Female")
SPECIALIZATIONS = ("Neurology", "Psychiatry", "Geriatric medicine", "Radiology", "General medicine")


def _required(value: str) -> str:
    value = value.strip()
    if not value:
        raise ValueError("Required")
    return value


class AccountIn(BaseModel):
    """Step 1 of both forms: the User attributes (class diagram 5.3)."""

    full_name: str
    email: str
    password: str

    @field_validator("full_name")
    @classmethod
    def check_name(cls, value: str) -> str:
        return _required(value)

    @field_validator("email")
    @classmethod
    def check_email(cls, value: str) -> str:
        value = _required(value).lower()
        if not EMAIL.match(value):
            raise ValueError("Enter a valid email")
        return value

    @field_validator("password")
    @classmethod
    def check_password(cls, value: str) -> str:
        if len(value) < 8:
            raise ValueError("At least 8 characters")
        if not any(char.isdigit() for char in value):
            raise ValueError("Add at least 1 number")
        return value


class PatientRegisterIn(AccountIn):
    age: int
    gender: str
    contact_no: str
    medical_history: str | None = None

    @field_validator("age")
    @classmethod
    def check_age(cls, value: int) -> int:
        if not 18 <= value <= 120:
            raise ValueError("Enter an age from 18 to 120")
        return value

    @field_validator("gender")
    @classmethod
    def check_gender(cls, value: str) -> str:
        if value not in GENDERS:
            raise ValueError("Required")
        return value

    @field_validator("contact_no")
    @classmethod
    def check_phone(cls, value: str) -> str:
        value = _required(value)
        if not PHONE_PK.match(value):
            raise ValueError("Enter a number like +92 300 0000000")
        return value

    @field_validator("medical_history")
    @classmethod
    def clean_history(cls, value: str | None) -> str | None:
        return value.strip() or None if value else None


class DoctorRegisterIn(AccountIn):
    license_no: str
    specialization: str

    @field_validator("license_no")
    @classmethod
    def check_license(cls, value: str) -> str:
        value = _required(value).upper()
        if not PMDC.match(value):
            raise ValueError("Enter a PMDC number like 12345-N")
        return value

    @field_validator("specialization")
    @classmethod
    def check_specialization(cls, value: str) -> str:
        if value not in SPECIALIZATIONS:
            raise ValueError("Required")
        return value


class RegisterOut(BaseModel):
    email: str
    role: str
    account_status: str
