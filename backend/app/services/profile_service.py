"""Manage profile (UC-03, sequence 5.4.3): viewProfile() returns the account with the role's ERD
profile; updateProfile(details) changes only the fields that role may edit (patients and doctors;
admins only view their account, decided 5 Dec 2026)."""
from fastapi.exceptions import RequestValidationError
from pydantic import ValidationError
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import AppUser, Doctor, Patient
from app.schemas.me import DoctorProfileIn, DoctorProfileOut, MeOut, PatientProfileIn, PatientProfileOut

# The profile table per role and how it is shown (D3).
_PROFILES = {
    "PATIENT": (Patient, "patient", PatientProfileOut),
    "DOCTOR": (Doctor, "doctor", DoctorProfileOut),
}
# Fields each role may edit. The PMDC number is not editable: changing it would need a new
# verification (docs/SCREENS.md).
_EDITABLE = {"PATIENT": PatientProfileIn, "DOCTOR": DoctorProfileIn}


def _profile_row(db: Session, user: AppUser) -> Patient | Doctor:
    model = _PROFILES[user.role][0]
    return db.scalar(select(model).where(model.user_id == user.user_id))


def view_profile(db: Session, user: AppUser) -> MeOut:
    me = MeOut.model_validate(user, from_attributes=True)
    if user.role in _PROFILES:
        _, key, schema = _PROFILES[user.role]
        setattr(me, key, schema.model_validate(_profile_row(db, user)))
    return me


def update_profile(db: Session, user: AppUser, details: dict) -> MeOut:
    try:
        changes = _EDITABLE[user.role].model_validate(details).model_dump(exclude_unset=True)
    except ValidationError as exc:
        # Same 422 shape as any other form error, one message per field (ERR-14).
        raise RequestValidationError(exc.errors()) from exc

    if "full_name" in changes:
        user.full_name = changes.pop("full_name")
    if changes:
        row = _profile_row(db, user)
        for name, value in changes.items():
            setattr(row, name, value)
    db.commit()
    return view_profile(db, user)
