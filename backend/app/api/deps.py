"""Request dependencies: who is calling. Every protected route depends on current_user
(SRDS 3.3.4.2.1: the backend verifies the token and loads the user on every request)."""
from fastapi import Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.core.errors import ApiError
from app.core.security import verify_access_token
from app.db.session import get_db
from app.models import AppUser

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
