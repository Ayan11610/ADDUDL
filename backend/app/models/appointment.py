"""Appointment (ERD 5.4): Patient BOOKS it, Doctor MANAGES it.
State machine 5.5 allows only PENDING, CONFIRMED and CANCELLED."""
from datetime import date

from sqlalchemy import CheckConstraint, Date, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base

APPOINTMENT_STATUSES = ("PENDING", "CONFIRMED", "CANCELLED")


class Appointment(Base):
    __tablename__ = "appointment"
    __table_args__ = (
        CheckConstraint(f"status IN {APPOINTMENT_STATUSES}", name="ck_appointment_status"),
    )

    appointment_id: Mapped[str] = mapped_column(String, primary_key=True)
    patient_id: Mapped[str] = mapped_column(ForeignKey("patient.patient_id", ondelete="CASCADE"))
    doctor_id: Mapped[str] = mapped_column(ForeignKey("doctor.doctor_id", ondelete="CASCADE"))
    appointment_date: Mapped[date] = mapped_column(Date)
    time_slot: Mapped[str] = mapped_column(String)
    reason: Mapped[str | None] = mapped_column(Text)
    status: Mapped[str] = mapped_column(String)
