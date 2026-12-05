"""Create questionnaire: Questionnaire (ERD 5.4): the fixed screening questionnaire.

Revision ID: 0005
Revises: 0004
Create Date: 2026-12-05
"""
from alembic import op
import sqlalchemy as sa

revision = "0005"
down_revision = "0004"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "questionnaire",
        sa.Column("questionnaire_id", sa.String(), primary_key=True),
        sa.Column("title", sa.String(), nullable=False),
        sa.Column("version", sa.String(), nullable=False),
        sa.Column("total_questions", sa.Integer(), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("questionnaire")
