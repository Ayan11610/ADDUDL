"""Create admin: Admin is-a User (ERD 5.4).

Revision ID: 0003
Revises: 0002
Create Date: 2026-12-05
"""
from alembic import op
import sqlalchemy as sa

revision = "0003"
down_revision = "0002"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "admin",
        sa.Column("admin_id", sa.String(), primary_key=True),
        sa.Column("user_id", sa.String(), sa.ForeignKey("app_user.user_id", ondelete="CASCADE"), nullable=False, unique=True),
        sa.Column("access_level", sa.String(), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("admin")
