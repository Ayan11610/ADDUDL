"""Account rules for every request (UC-01, state machine 5.5): only ACTIVE accounts get in.
Pending and rejected doctors and blocked users are refused, so a blocked user's session stops
working on their next request."""
from app.core.errors import ApiError
from app.models import AppUser

# The codes let the login page show AUTH-03, AUTH-04 and AUTH-05.
_REFUSED = {
    "PENDING": ("ACCOUNT_PENDING", "Account pending verification"),
    "REJECTED": ("ACCOUNT_REJECTED", "Application not approved"),
    "BLOCKED": ("ACCOUNT_BLOCKED", "Account blocked. Contact support."),
}


def check_account_status(user: AppUser, allow_pending_doctor: bool = False) -> None:
    # A pending doctor may read their own account only, to see DOC-02 (decided 5 Dec 2026).
    if allow_pending_doctor and user.role == "DOCTOR" and user.account_status == "PENDING":
        return
    refused = _REFUSED.get(user.account_status)
    if refused:
        code, detail = refused
        raise ApiError(403, code, detail)
