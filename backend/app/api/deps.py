"""Request dependencies: who is calling and what they may do. Every protected route depends on
active_user or require_role (SRDS 3.3.4.2.1: the backend verifies the token, loads the user and
checks role and account status on every request; the frontend only hides what it cannot do)."""
from collections.abc import Callable

from fastapi import Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.core.errors import ApiError
from app.core.security import verify_access_token
from app.db.session import get_db
from app.models import AppUser
from app.services.account_service import check_account_status

_bearer = HTTPBearer(auto_error=False)


def current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(_bearer),
    db: Session = Depends(get_db),
) -> AppUser:
    if credentials is None:
        raise ApiError(401, "NOT_AUTHENTICATED", "Please log in to continue.")
    claims = verify_access_token(credentials.credentials)
    user = db.get(AppUser, claims["sub"])
    if user is None:
        raise ApiError(403, "ACCOUNT_NOT_FOUND", "No ADDS account belongs to this login.")
    return user


def access_token(credentials: HTTPAuthorizationCredentials | None = Depends(_bearer)) -> str:
    """The caller's own Supabase token, for Auth calls made on their behalf (change password)."""
    if credentials is None:
        raise ApiError(401, "NOT_AUTHENTICATED", "Please log in to continue.")
    return credentials.credentials


def active_user(user: AppUser = Depends(current_user)) -> AppUser:
    check_account_status(user)
    return user


def own_account_user(user: AppUser = Depends(current_user)) -> AppUser:
    """GET /me only: also lets a pending doctor in, so the app can show DOC-02. Every other route
    still refuses them (state machine 5.5: pending is access denied)."""
    check_account_status(user, allow_pending_doctor=True)
    return user


def require_role(*roles: str) -> Callable[[AppUser], AppUser]:
    """Use case diagrams 3.1 to 3.8: each route is open only to the roles drawn for it."""

    def dependency(user: AppUser = Depends(active_user)) -> AppUser:
        if user.role not in roles:
            raise ApiError(403, "ROLE_FORBIDDEN", "You do not have access to this page.")
        return user

    return dependency
