"""MRIScan (ERD 5.4): Patient UPLOADS it. uploaded_by is the uploading user (patient or doctor);
file_path is the object path in the private Storage bucket. Rejected uploads are never stored (5.5)."""
from datetime import datetime

from sqlalchemy import DateTime, Float, ForeignKey, String, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class MRIScan(Base):
    __tablename__ = "mri_scan"

    scan_id: Mapped[str] = mapped_column(String, primary_key=True)
    patient_id: Mapped[str] = mapped_column(ForeignKey("patient.patient_id", ondelete="CASCADE"))
    uploaded_by: Mapped[str] = mapped_column(ForeignKey("app_user.user_id"))
    file_path: Mapped[str] = mapped_column(String)
    file_format: Mapped[str] = mapped_column(String)
    file_size: Mapped[float] = mapped_column(Float)
    scan_status: Mapped[str] = mapped_column(String)
    uploaded_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
