"""Patient is-a User (ERD 5.4). Field mapping from the registration boards: D3."""
from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class Patient(Base):
    __tablename__ = "patient"

    patient_id: Mapped[str] = mapped_column(String, primary_key=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("app_user.user_id", ondelete="CASCADE"), unique=True)
    age: Mapped[int | None] = mapped_column(Integer)
    gender: Mapped[str | None] = mapped_column(String)
    contact_no: Mapped[str | None] = mapped_column(String)
    medical_history: Mapped[str | None] = mapped_column(Text)
