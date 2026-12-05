"""Create patient: Patient is-a User (ERD 5.4). Field mapping from the boards: D3.

Revision ID: 0002
Revises: 0001
Create Date: 2026-12-05
"""
from alembic import op
import sqlalchemy as sa

revision = "0002"
down_revision = "0001"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "patient",
        sa.Column("patient_id", sa.String(), primary_key=True),
        sa.Column("user_id", sa.String(), sa.ForeignKey("app_user.user_id", ondelete="CASCADE"), nullable=False, unique=True),
        sa.Column("age", sa.Integer()),
        sa.Column("gender", sa.String()),
        sa.Column("contact_no", sa.String()),
        sa.Column("medical_history", sa.Text()),
    )


def downgrade() -> None:
    op.drop_table("patient")
