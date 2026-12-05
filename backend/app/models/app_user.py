"""User (ERD 5.4, class diagram 5.3), table app_user. user_id is the Supabase Auth user id;
the ERD's passwordHash is held by Supabase Auth, never copied here."""
from datetime import datetime

from sqlalchemy import CheckConstraint, DateTime, String, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base

ROLES = ("PATIENT", "DOCTOR", "ADMIN")
# State machine 5.5: doctors start PENDING; approve -> ACTIVE, reject -> REJECTED; admins block.
ACCOUNT_STATUSES = ("ACTIVE", "PENDING", "REJECTED", "BLOCKED")


class AppUser(Base):
    __tablename__ = "app_user"
    __table_args__ = (
        CheckConstraint(f"role IN {ROLES}", name="ck_app_user_role"),
        CheckConstraint(f"account_status IN {ACCOUNT_STATUSES}", name="ck_app_user_account_status"),
    )

    user_id: Mapped[str] = mapped_column(String, primary_key=True)
    full_name: Mapped[str] = mapped_column(String)
    email: Mapped[str] = mapped_column(String, unique=True)
    role: Mapped[str] = mapped_column(String)
    account_status: Mapped[str] = mapped_column(String)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
