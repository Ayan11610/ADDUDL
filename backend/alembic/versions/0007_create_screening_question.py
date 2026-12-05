"""Create screening_question: ScreeningQuestion (ERD 5.4): Questionnaire CONTAINS it, ScreeningEngine SCORES it.

Revision ID: 0007
Revises: 0006
Create Date: 2026-12-05
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import JSONB

revision = "0007"
down_revision = "0006"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "screening_question",
        sa.Column("question_id", sa.String(), primary_key=True),
        sa.Column("questionnaire_id", sa.String(), sa.ForeignKey("questionnaire.questionnaire_id"), nullable=False),
        sa.Column("engine_id", sa.String(), sa.ForeignKey("screening_engine.engine_id"), nullable=False),
        sa.Column("domain", sa.String(), nullable=False),
        sa.Column("question_text", sa.Text(), nullable=False),
        sa.Column("options", JSONB(), nullable=False),
        sa.Column("weight", sa.Integer(), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("screening_question")
