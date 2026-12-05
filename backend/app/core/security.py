"""Checks Supabase access tokens (SRDS 3.3.4.2.1: the backend trusts no request without one).

Tokens are verified with the project's public signing keys (JWKS), so no JWT secret is stored
(decision of 5 Dec 2026, docs/DECISIONS.md).
"""
import jwt

from app.core.config import get_settings
from app.core.errors import ApiError

_settings = get_settings()
_jwks = jwt.PyJWKClient(f"{_settings.auth_issuer}/.well-known/jwks.json", cache_keys=True)
# Supabase stamps "iat" in whole seconds, so a fresh token can look issued slightly in the future
# when the two clocks differ by a fraction of a second; a small tolerance avoids false 401s.
CLOCK_LEEWAY_SECONDS = 30


def verify_access_token(token: str) -> dict:
    """Return the token's claims, or raise 401 if it is not a valid Supabase access token."""
    try:
        signing_key = _jwks.get_signing_key_from_jwt(token)
        return jwt.decode(
            token,
            signing_key.key,
            algorithms=["ES256", "RS256"],
            audience="authenticated",
            issuer=_settings.auth_issuer,
            leeway=CLOCK_LEEWAY_SECONDS,
        )
    except jwt.PyJWTError as exc:
        raise ApiError(401, "INVALID_TOKEN", "Your session is not valid. Please log in again.") from exc
