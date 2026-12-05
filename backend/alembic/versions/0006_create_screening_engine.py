"""Create screening_engine: ScreeningEngine (ERD 5.4): the rule set in use.

Revision ID: 0006
Revises: 0005
Create Date: 2026-12-05
"""
from alembic import op
import sqlalchemy as sa

revision = "0006"
down_revision = "0005"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "screening_engine",
        sa.Column("engine_id", sa.String(), primary_key=True),
        sa.Column("rule_set_version", sa.String(), nullable=False),
        sa.Column("threshold_score", sa.Float(), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("screening_engine")
