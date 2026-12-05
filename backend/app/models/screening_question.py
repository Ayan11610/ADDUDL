"""ScreeningQuestion (ERD 5.4): Questionnaire CONTAINS it; ScreeningEngine SCORES it (engine_id,
decision of 5 Dec 2026). options holds the answer choices as JSON."""
from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class ScreeningQuestion(Base):
    __tablename__ = "screening_question"

    question_id: Mapped[str] = mapped_column(String, primary_key=True)
    questionnaire_id: Mapped[str] = mapped_column(ForeignKey("questionnaire.questionnaire_id"))
    engine_id: Mapped[str] = mapped_column(ForeignKey("screening_engine.engine_id"))
    domain: Mapped[str] = mapped_column(String)
    question_text: Mapped[str] = mapped_column(Text)
    options: Mapped[list] = mapped_column(JSONB)
    weight: Mapped[int] = mapped_column(Integer)
