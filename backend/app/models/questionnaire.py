"""Questionnaire (ERD 5.4): the fixed screening questionnaire, seeded (team decision: not editable)."""
from sqlalchemy import Integer, String
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class Questionnaire(Base):
    __tablename__ = "questionnaire"

    questionnaire_id: Mapped[str] = mapped_column(String, primary_key=True)
    title: Mapped[str] = mapped_column(String)
    version: Mapped[str] = mapped_column(String)
    total_questions: Mapped[int] = mapped_column(Integer)
