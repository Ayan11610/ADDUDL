"""ScreeningEngine (ERD 5.4): the rule set in use. Phase 1 evaluation is rule-based (no AI)."""
from sqlalchemy import Float, String
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class ScreeningEngine(Base):
    __tablename__ = "screening_engine"

    engine_id: Mapped[str] = mapped_column(String, primary_key=True)
    rule_set_version: Mapped[str] = mapped_column(String)
    threshold_score: Mapped[float] = mapped_column(Float)
