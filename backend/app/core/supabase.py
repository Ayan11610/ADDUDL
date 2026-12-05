"""Server-side calls to Supabase (Auth admin and Storage) with the service role key.
The key is read from backend/.env and never leaves the backend (CLAUDE.md section 5)."""
import httpx

from app.core.config import get_settings


def supabase_client() -> httpx.Client:
    settings = get_settings()
    key = settings.supabase_service_role_key
    return httpx.Client(
        base_url=settings.supabase_url.rstrip("/"),
        headers={"apikey": key, "Authorization": f"Bearer {key}"},
        timeout=20,
    )
