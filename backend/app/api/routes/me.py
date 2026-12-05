"""The signed-in user's own account (UC-03). F4 adds PATCH /me and POST /me/profile."""
from fastapi import APIRouter, Depends

from app.api.deps import current_user
from app.models import AppUser
from app.schemas.me import MeOut

router = APIRouter(prefix="/me", tags=["me"])


@router.get("", response_model=MeOut)
def read_me(user: AppUser = Depends(current_user)) -> AppUser:
    return user
