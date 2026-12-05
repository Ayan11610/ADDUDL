"""Create cognitive_screening: CognitiveScreening (ERD 5.4): Patient TAKES it, BASED ON a Questionnaire, ScreeningEngine EVALUATES it.

Revision ID: 0008
Revises: 0007
Create Date: 2026-12-05
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import JSONB

revision = "0008"
down_revision = "0007"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "cognitive_screening",
        sa.Column("screening_id", sa.String(), primary_key=True),
        sa.Column("patient_id", sa.String(), sa.ForeignKey("patient.patient_id", ondelete="CASCADE"), nullable=False),
        sa.Column("questionnaire_id", sa.String(), sa.ForeignKey("questionnaire.questionnaire_id"), nullable=False),
        sa.Column("engine_id", sa.String(), sa.ForeignKey("screening_engine.engine_id"), nullable=False),
        sa.Column("responses", JSONB(), nullable=False),
        sa.Column("total_score", sa.Float()),
        sa.Column("risk_level", sa.String()),
        sa.Column("mri_recommended", sa.Boolean()),
        sa.Column("screened_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("cognitive_screening")
