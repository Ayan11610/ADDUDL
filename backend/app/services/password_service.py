"""Change password (UC-03, sequence 5.4.3): changePassword(oldPwd, newPwd) first runs
verifyCredentials(email, password) against Supabase Auth, then sets the new password. Supabase's
own password update does not ask for the old one, so the backend checks it (decided 5 Dec 2026)."""
from fastapi.exceptions import RequestValidationError

from app.core.errors import ApiError
from app.core.supabase import supabase_client
from app.models import AppUser
from app.schemas import fields


def _field_error(field: str, message: str) -> RequestValidationError:
    """The same 422 shape as any other form error, shown under that field."""
    return RequestValidationError([{"loc": ("body", field), "type": "value_error", "ctx": {"error": message}}])


def verify_credentials(email: str, password: str) -> None:
    with supabase_client() as client:
        response = client.post(
            "/auth/v1/token",
            params={"grant_type": "password"},
            json={"email": email, "password": password},
        )
        if response.status_code == 429:
            raise ApiError(429, "TOO_MANY_ATTEMPTS", "Too many attempts. Try in 15 min.")
        if response.status_code != 200:
            raise _field_error("current_password", "Incorrect password")
        # The check signs in once; end that extra session at once (this one only, not the user's).
        token = response.json()["access_token"]
        client.post("/auth/v1/logout", params={"scope": "local"}, headers={"Authorization": f"Bearer {token}"})


def change_password(user: AppUser, token: str, current_password: str, new_password: str) -> None:
    try:
        fields.check_not_email(new_password, user.email)
    except ValueError as exc:
        raise _field_error("new_password", str(exc)) from exc
    verify_credentials(user.email, current_password)
    # Set it with the user's own session, so they stay logged in (decided 5 Dec 2026); Supabase
    # then ends their other sessions. The admin API would end every session, this one too.
    with supabase_client() as client:
        response = client.put("/auth/v1/user", json={"password": new_password}, headers={"Authorization": f"Bearer {token}"})
    response.raise_for_status()
