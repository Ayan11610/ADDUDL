"""Doctor is-a User (ERD 5.4). verified_by holds "Admin VERIFIES Doctor"; license_no is the PMDC number."""
from sqlalchemy import Boolean, ForeignKey, String, false
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class Doctor(Base):
    __tablename__ = "doctor"

    doctor_id: Mapped[str] = mapped_column(String, primary_key=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("app_user.user_id", ondelete="CASCADE"), unique=True)
    specialization: Mapped[str | None] = mapped_column(String)
    license_no: Mapped[str | None] = mapped_column(String)
    is_verified: Mapped[bool] = mapped_column(Boolean, server_default=false())
    verified_by: Mapped[str | None] = mapped_column(ForeignKey("admin.admin_id"))
