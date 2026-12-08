"""Settings read from backend/.env (module 11). Secrets live only there, never in code."""
from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str
    supabase_url: str
    supabase_service_role_key: str
    storage_bucket: str = "mri-scans"
    # Upload gate (docs/DATASET.md): only for a patient whose latest screening recommends an MRI.
    mri_upload_requires_flagged_screening: bool = True
    frontend_origin: str = "http://localhost:5173"

    # Fixed clinic hours (D4), the same for every verified doctor: days (0 = Monday), opening hours,
    # slot length and how far ahead patients can book.
    clinic_days: str = "0,1,2,3,4"
    clinic_start: str = "09:00"
    clinic_end: str = "17:00"
    slot_minutes: int = 30
    booking_window_days: int = 28

    admin_full_name: str = "ADDS Admin"
    admin_email: str = ""
    admin_password: str = ""
    admin_access_level: str = "FULL"

    # Password of the demo accounts made by app/scripts/seed_demo.py (F16).
    demo_password: str = ""

    # Auth emails (D15): Gmail SMTP, applied to Supabase by app/scripts/apply_auth_emails.py
    supabase_access_token: str = ""
    smtp_host: str = "smtp.gmail.com"
    smtp_port: int = 465
    smtp_user: str = ""
    smtp_pass: str = ""
    smtp_sender_name: str = "ADDS"

    @property
    def sqlalchemy_url(self) -> str:
        # Supabase gives a plain postgresql:// URI; SQLAlchemy needs the psycopg 3 driver named.
        return self.database_url.replace("postgresql://", "postgresql+psycopg://", 1)

    @property
    def project_ref(self) -> str:
        return self.supabase_url.split("//", 1)[1].split(".", 1)[0]

    @property
    def auth_issuer(self) -> str:
        return f"{self.supabase_url.rstrip('/')}/auth/v1"


@lru_cache
def get_settings() -> Settings:
    return Settings()
