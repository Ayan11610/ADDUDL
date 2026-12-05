"""Admin user management routes (UC-04 View User Details and Update Account Status, SFR-018,
sequence 5.4.4). Admin only (use case 3.5)."""
from typing import Literal

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.db.session import get_db
from app.models import AppUser
from app.schemas.users import UserDetailOut, UserPageOut
from app.services import account_status_service, user_admin_service

router = APIRouter(prefix="/admin/users", tags=["admin"])
_ADMIN = require_role("ADMIN")


@router.get("", response_model=UserPageOut)
def view_users(
    role: Literal["PATIENT", "DOCTOR"],
    status: Literal["ACTIVE", "BLOCKED"] | None = None,
    search: str = "",
    page: int = Query(1, ge=1),
    _: AppUser = Depends(_ADMIN),
    db: Session = Depends(get_db),
) -> UserPageOut:
    return user_admin_service.view_users(db, role, status, search, page)


@router.get("/{user_id}", response_model=UserDetailOut)
def view_user_details(user_id: str, _: AppUser = Depends(_ADMIN), db: Session = Depends(get_db)) -> UserDetailOut:
    return user_admin_service.view_user_details(db, user_id)


@router.post("/{user_id}/block", response_model=UserDetailOut)
def block_user(user_id: str, _: AppUser = Depends(_ADMIN), db: Session = Depends(get_db)) -> UserDetailOut:
    account_status_service.update_account_status(db, user_id, "BLOCKED")
    return user_admin_service.view_user_details(db, user_id)


@router.post("/{user_id}/activate", response_model=UserDetailOut)
def activate_user(user_id: str, _: AppUser = Depends(_ADMIN), db: Session = Depends(get_db)) -> UserDetailOut:
    account_status_service.update_account_status(db, user_id, "ACTIVE")
    return user_admin_service.view_user_details(db, user_id)
