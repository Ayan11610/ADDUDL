"""The signed-in user's own account (UC-01 step 4, UC-03). GET /me identifies the role after
sign-in and returns the profile (viewProfile, every role; a pending doctor too, for DOC-02).
PATCH /me is updateProfile and POST /me/password is changePassword (sequence 5.4.3), for patients
and doctors only: use case 3.4 draws no admin, and admins only view their account (decided 5 Dec 2026)."""
from fastapi import APIRouter, Body, Depends
from sqlalchemy.orm import Session

from app.api.deps import access_token, own_account_user, require_role
from app.db.session import get_db
from app.models import AppUser
from app.schemas.me import MeOut, PasswordChangeIn
from app.services import password_service, profile_service

router = APIRouter(prefix="/me", tags=["me"])
_PATIENT_OR_DOCTOR = require_role("PATIENT", "DOCTOR")


@router.get("", response_model=MeOut)
def read_me(user: AppUser = Depends(own_account_user), db: Session = Depends(get_db)) -> MeOut:
    return profile_service.view_profile(db, user)


@router.patch("", response_model=MeOut)
def update_me(
    details: dict = Body(...),
    user: AppUser = Depends(_PATIENT_OR_DOCTOR),
    db: Session = Depends(get_db),
) -> MeOut:
    return profile_service.update_profile(db, user, details)


@router.post("/password", status_code=204)
def change_password(
    passwords: PasswordChangeIn,
    user: AppUser = Depends(_PATIENT_OR_DOCTOR),
    token: str = Depends(access_token),
) -> None:
    password_service.change_password(user, token, passwords.current_password, passwords.new_password)
