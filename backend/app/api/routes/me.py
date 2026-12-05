"""The signed-in user's own account. UC-01 step 4: after sign-in the frontend calls GET /me to
identify the role (and is refused with the account status code if the account is not active).
F4 adds PATCH /me and POST /me/profile."""
from fastapi import APIRouter, Depends

from app.api.deps import active_user
from app.models import AppUser
from app.schemas.me import MeOut

router = APIRouter(prefix="/me", tags=["me"])


@router.get("", response_model=MeOut)
def read_me(user: AppUser = Depends(active_user)) -> AppUser:
    return user
