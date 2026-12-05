"""Seeds the first admin from backend/.env: a confirmed Supabase Auth user, its app_user row
(role ADMIN, ACTIVE) and its admin row. Safe to run again.

Run from backend/: python -m app.scripts.seed_admin
"""
import sys

from sqlalchemy import select

from app.core.config import get_settings
from app.core.supabase import supabase_client
from app.db.session import SessionLocal
from app.models import Admin, AppUser
from app.services import id_service


def create_auth_user(email: str, password: str) -> str:
    with supabase_client() as client:
        response = client.post(
            "/auth/v1/admin/users",
            json={"email": email, "password": password, "email_confirm": True},
        )
    if response.status_code >= 400:
        sys.exit(f"Supabase Auth refused the admin user: {response.text}")
    return response.json()["id"]


def main() -> None:
    settings = get_settings()
    if not settings.admin_email or not settings.admin_password:
        sys.exit("Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env first.")

    with SessionLocal() as db:
        if db.scalar(select(AppUser).where(AppUser.email == settings.admin_email)):
            print(f"Admin {settings.admin_email} already exists.")
            return

        user_id = create_auth_user(settings.admin_email, settings.admin_password)
        db.add(AppUser(
            user_id=user_id,
            full_name=settings.admin_full_name,
            email=settings.admin_email,
            role="ADMIN",
            account_status="ACTIVE",
        ))
        db.flush()
        admin_id = id_service.next_id(db, Admin.admin_id, id_service.ADMIN)
        db.add(Admin(admin_id=admin_id, user_id=user_id, access_level=settings.admin_access_level))
        db.commit()
        print(f"Created admin {admin_id} ({settings.admin_email}).")


if __name__ == "__main__":
    main()
