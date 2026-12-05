"""Settings read from backend/.env (module 11). Secrets live only there, never in code."""
from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str
    supabase_url: str
    supabase_service_role_key: str
    storage_bucket: str = "mri-scans"
    frontend_origin: str = "http://localhost:5173"

    admin_full_name: str = "ADDS Admin"
    admin_email: str = ""
    admin_password: str = ""
    admin_access_level: str = "FULL"

    @property
    def sqlalchemy_url(self) -> str:
        # Supabase gives a plain postgresql:// URI; SQLAlchemy needs the psycopg 3 driver named.
        return self.database_url.replace("postgresql://", "postgresql+psycopg://", 1)

    @property
    def auth_issuer(self) -> str:
        return f"{self.supabase_url.rstrip('/')}/auth/v1"


@lru_cache
def get_settings() -> Settings:
    return Settings()
