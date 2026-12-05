"""Create app_user: User (ERD 5.4). user_id is the Supabase Auth user id; the ERD's passwordHash stays in Supabase Auth.

Revision ID: 0001
Revises:
Create Date: 2026-12-05
"""
from alembic import op
import sqlalchemy as sa

revision = "0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "app_user",
        sa.Column("user_id", sa.String(), primary_key=True),
        sa.Column("full_name", sa.String(), nullable=False),
        sa.Column("email", sa.String(), nullable=False, unique=True),
        sa.Column("role", sa.String(), nullable=False),
        sa.Column("account_status", sa.String(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.CheckConstraint("role IN ('PATIENT', 'DOCTOR', 'ADMIN')", name="ck_app_user_role"),
        # State machine 5.5: doctors start PENDING; approve -> ACTIVE, reject -> REJECTED; admins block.
        sa.CheckConstraint(
            "account_status IN ('ACTIVE', 'PENDING', 'REJECTED', 'BLOCKED')", name="ck_app_user_account_status"
        ),
    )


def downgrade() -> None:
    op.drop_table("app_user")
