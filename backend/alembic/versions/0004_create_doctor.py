"""Create doctor: Doctor is-a User (ERD 5.4). verified_by holds "Admin VERIFIES Doctor".

Revision ID: 0004
Revises: 0003
Create Date: 2026-12-05
"""
from alembic import op
import sqlalchemy as sa

revision = "0004"
down_revision = "0003"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "doctor",
        sa.Column("doctor_id", sa.String(), primary_key=True),
        sa.Column("user_id", sa.String(), sa.ForeignKey("app_user.user_id", ondelete="CASCADE"), nullable=False, unique=True),
        sa.Column("specialization", sa.String()),
        sa.Column("license_no", sa.String()),
        sa.Column("is_verified", sa.Boolean(), server_default=sa.false(), nullable=False),
        sa.Column("verified_by", sa.String(), sa.ForeignKey("admin.admin_id")),
    )


def downgrade() -> None:
    op.drop_table("doctor")
