"""Manage users (UC-04 View User Details and Update Account Status, SFR-018): the admin's list of
patients and approved doctors, one user's details, and the status change. Only ERD fields, plus
the last sign-in time that Supabase Auth keeps."""
from datetime import datetime

from pydantic import BaseModel

from app.schemas.me import MeOut


class UserRowOut(BaseModel):
    user_id: str
    full_name: str
    email: str
    role: str
    account_status: str
    last_sign_in_at: datetime | None


class UserPageOut(BaseModel):
    items: list[UserRowOut]
    total: int
    page: int
    page_size: int


class UserDetailOut(MeOut):
    """viewUserDetails(userId) → viewProfile() (sequence 5.4.4), with the account's last login."""

    last_sign_in_at: datetime | None
