"""CognitiveScreening (ERD 5.4): Patient TAKES it, BASED ON a Questionnaire, ScreeningEngine EVALUATES it.
total_score, risk_level and mri_recommended stay empty while evaluation is deferred (UC-05 exception)."""
from datetime import datetime

from sqlalchemy import Boolean, DateTime, Float, ForeignKey, String, func
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class CognitiveScreening(Base):
    __tablename__ = "cognitive_screening"

    screening_id: Mapped[str] = mapped_column(String, primary_key=True)
    patient_id: Mapped[str] = mapped_column(ForeignKey("patient.patient_id", ondelete="CASCADE"))
    questionnaire_id: Mapped[str] = mapped_column(ForeignKey("questionnaire.questionnaire_id"))
    engine_id: Mapped[str] = mapped_column(ForeignKey("screening_engine.engine_id"))
    responses: Mapped[dict] = mapped_column(JSONB)
    total_score: Mapped[float | None] = mapped_column(Float)
    risk_level: Mapped[str | None] = mapped_column(String)
    mri_recommended: Mapped[bool | None] = mapped_column(Boolean)
    screened_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
