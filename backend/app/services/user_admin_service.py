"""Manage users (UC-04, sequence 5.4.4): viewUsers() lists the accounts, viewUserDetails(userId)
calls viewProfile(), updateAccountStatus(userId, status) calls User.setAccountStatus(status).
The list holds patients and the doctors the admin has approved; pending and rejected doctors belong
to Verifications and admins are not listed (decided 5 Dec 2026). "Last active" is Supabase Auth's
last sign-in, read from its auth.users table."""
from sqlalchemy import String, cast, column, func, or_, select, table
from sqlalchemy.orm import Session

from app.core.errors import ApiError
from app.models import AppUser, Doctor
from app.schemas.users import UserDetailOut, UserPageOut, UserRowOut
from app.services import profile_service

PAGE_SIZE = 20
MANAGED_STATUSES = ("ACTIVE", "BLOCKED")
_auth_users = table("users", column("id"), column("last_sign_in_at"), schema="auth")
_last_sign_in = (
    select(_auth_users.c.last_sign_in_at)
    .where(cast(_auth_users.c.id, String) == AppUser.user_id)
    .scalar_subquery()
)


def _managed():
    """Accounts the admin manages here: patients, and doctors with an approved application."""
    approved = select(Doctor.user_id).where(Doctor.is_verified.is_(True))
    return AppUser.account_status.in_(MANAGED_STATUSES) & (
        (AppUser.role == "PATIENT") | ((AppUser.role == "DOCTOR") & AppUser.user_id.in_(approved))
    )


def view_users(db: Session, role: str, status: str | None, search: str, page: int) -> UserPageOut:
    filters = [_managed(), AppUser.role == role]
    if status:
        filters.append(AppUser.account_status == status)
    if search.strip():
        pattern = f"%{search.strip()}%"
        filters.append(or_(AppUser.full_name.ilike(pattern), AppUser.email.ilike(pattern)))
    total = db.scalar(select(func.count()).select_from(AppUser).where(*filters))
    rows = db.execute(
        select(AppUser, _last_sign_in.label("last_sign_in_at"))
        .where(*filters)
        .order_by(AppUser.full_name, AppUser.user_id)
        .offset((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
    ).all()
    items = [
        UserRowOut(
            user_id=user.user_id,
            full_name=user.full_name,
            email=user.email,
            role=user.role,
            account_status=user.account_status,
            last_sign_in_at=last,
        )
        for user, last in rows
    ]
    return UserPageOut(items=items, total=total, page=page, page_size=PAGE_SIZE)


def managed_user(db: Session, user_id: str) -> AppUser:
    user = db.scalar(select(AppUser).where(AppUser.user_id == user_id, _managed()))
    if user is None:
        raise ApiError(404, "USER_NOT_FOUND", "This user does not exist.")
    return user


def view_user_details(db: Session, user_id: str) -> UserDetailOut:
    user = managed_user(db, user_id)
    profile = profile_service.view_profile(db, user)
    last = db.scalar(select(_last_sign_in.label("last")).where(AppUser.user_id == user_id))
    return UserDetailOut(**profile.model_dump(), last_sign_in_at=last)
