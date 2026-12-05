"""Update account status (UC-04, sequence 5.4.4): updateAccountStatus(userId, status) calls
User.setAccountStatus(status). Only Active and Blocked (ADM-12). Blocking also bans the user in
Supabase Auth, which ends their sessions and stops new logins; activating lifts the ban (decided
5 Dec 2026). If Supabase or the database fails, the previous status stays (UC-04 exception, ADM-13)."""
from sqlalchemy.orm import Session

from app.core.errors import ApiError
from app.core.supabase import supabase_client
from app.models import AppUser
from app.services.user_admin_service import managed_user

# Supabase has no permanent ban; 100 years is its usual stand-in. "none" lifts the ban.
_BAN = {"BLOCKED": "876000h", "ACTIVE": "none"}
_FAILED = ApiError(502, "STATUS_UPDATE_FAILED", "Couldn't update status. Try again.")


def _set_supabase_ban(user_id: str, status: str) -> None:
    with supabase_client() as client:
        response = client.put(f"/auth/v1/admin/users/{user_id}", json={"ban_duration": _BAN[status]})
    if response.status_code != 200:
        raise _FAILED


def set_account_status(user: AppUser, status: str) -> None:
    """User.setAccountStatus(status) in class diagram 5.3."""
    user.account_status = status


def update_account_status(db: Session, user_id: str, status: str) -> None:
    # Admins are never managed users (404), so an admin cannot block themselves.
    user = managed_user(db, user_id)
    if user.account_status == status:
        raise ApiError(409, "STATUS_UNCHANGED", f"This account is already {status.lower()}.")
    previous = user.account_status
    _set_supabase_ban(user.user_id, status)
    try:
        set_account_status(user, status)
        db.commit()
    except Exception as exc:
        db.rollback()
        _set_supabase_ban(user.user_id, previous)
        raise _FAILED from exc
