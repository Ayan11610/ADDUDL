"""Admin is-a User (ERD 5.4). The first admin is seeded from .env (app/scripts/seed_admin.py)."""
from sqlalchemy import ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class Admin(Base):
    __tablename__ = "admin"

    admin_id: Mapped[str] = mapped_column(String, primary_key=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("app_user.user_id", ondelete="CASCADE"), unique=True)
    access_level: Mapped[str] = mapped_column(String)
