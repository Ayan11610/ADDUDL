"""Applies the ADDS Auth settings to Supabase: the NTF-28 layout for "Verify your email" (F2) and the
password reset (F3), the Gmail SMTP sender "ADDS" (D15), the logo in the public `brand` bucket, the
site URL the email links return to, and the password policy (decided 5 Dec 2026), so the reset page,
which talks to Supabase directly, cannot set a weaker password than the app allows.
The `mri-scans` bucket is not touched and stays private. Safe to run again.

Run from backend/: python -m app.scripts.apply_auth_emails
"""
import sys
from pathlib import Path
from string import Template

import httpx

from app.core.config import get_settings
from app.core.supabase import supabase_client

TEMPLATES = Path(__file__).resolve().parent.parent / "email_templates"
# Supabase's "lower, upper, numbers and symbols" option, exactly as its API lists it (the symbols
# match SYMBOLS in app/schemas/fields.py). Supabase has no maximum length; the app keeps 72.
PASSWORD_MIN_LENGTH = 8
PASSWORD_REQUIRED_CHARACTERS = (
    "abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};'\\\\:\"|<>?,./`~"
)
BRAND_BUCKET = "brand"
LOGO_NAME = "adds-mark-reverse.png"

# Copy from the ntf-EmailsPatient board; the reset email uses the same layout (docs/SCREENS.md).
EMAILS = {
    "confirmation": {
        "title": "Verify your email",
        "body": "Confirm your address to start.",
        "action": "Verify email",
    },
    "recovery": {
        "title": "Reset your password",
        "body": "Choose a new password for your account.",
        "action": "Reset password",
    },
}


def upload_logo() -> str:
    settings = get_settings()
    with supabase_client() as client:
        if client.get(f"/storage/v1/bucket/{BRAND_BUCKET}").status_code != 200:
            client.post(
                "/storage/v1/bucket", json={"id": BRAND_BUCKET, "name": BRAND_BUCKET, "public": True}
            ).raise_for_status()
        client.post(
            f"/storage/v1/object/{BRAND_BUCKET}/{LOGO_NAME}",
            content=(TEMPLATES / LOGO_NAME).read_bytes(),
            headers={"Content-Type": "image/png", "x-upsert": "true"},
        ).raise_for_status()
    return f"{settings.supabase_url.rstrip('/')}/storage/v1/object/public/{BRAND_BUCKET}/{LOGO_NAME}"


def render(kind: str, logo_url: str) -> str:
    layout = Template((TEMPLATES / "layout.html").read_text())
    return layout.substitute(logo_url=logo_url, **EMAILS[kind])


def main() -> None:
    settings = get_settings()
    missing = [
        name for name in ("supabase_access_token", "smtp_user", "smtp_pass") if not getattr(settings, name)
    ]
    if missing:
        sys.exit("Set these in backend/.env first: " + ", ".join(name.upper() for name in missing))

    logo_url = upload_logo()
    config = {
        # The links in the emails return to the React app.
        "site_url": settings.frontend_origin,
        "smtp_admin_email": settings.smtp_user,
        "smtp_host": settings.smtp_host,
        "smtp_port": str(settings.smtp_port),
        "smtp_user": settings.smtp_user,
        # Google shows app passwords in groups of four ("abcd efgh ..."); SMTP needs them without spaces.
        "smtp_pass": settings.smtp_pass.replace(" ", ""),
        "smtp_sender_name": settings.smtp_sender_name,
        "password_min_length": PASSWORD_MIN_LENGTH,
        "password_required_characters": PASSWORD_REQUIRED_CHARACTERS,
    }
    for kind, email in EMAILS.items():
        config[f"mailer_subjects_{kind}"] = email["title"]
        config[f"mailer_templates_{kind}_content"] = render(kind, logo_url)

    response = httpx.patch(
        f"https://api.supabase.com/v1/projects/{settings.project_ref}/config/auth",
        headers={"Authorization": f"Bearer {settings.supabase_access_token}"},
        json=config,
        timeout=30,
    )
    if response.status_code >= 400:
        sys.exit(f"Supabase refused the Auth settings: {response.status_code} {response.text}")
    print(f"Applied the ADDS Auth emails, the password policy and the SMTP sender "
          f"'{settings.smtp_sender_name}' <{settings.smtp_user}>.")


if __name__ == "__main__":
    main()
