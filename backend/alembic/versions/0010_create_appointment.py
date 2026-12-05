"""Create appointment: Appointment (ERD 5.4): Patient BOOKS it, Doctor MANAGES it.

Revision ID: 0010
Revises: 0009
Create Date: 2026-12-05
"""
from alembic import op
import sqlalchemy as sa

revision = "0010"
down_revision = "0009"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "appointment",
        sa.Column("appointment_id", sa.String(), primary_key=True),
        sa.Column("patient_id", sa.String(), sa.ForeignKey("patient.patient_id", ondelete="CASCADE"), nullable=False),
        sa.Column("doctor_id", sa.String(), sa.ForeignKey("doctor.doctor_id", ondelete="CASCADE"), nullable=False),
        sa.Column("appointment_date", sa.Date(), nullable=False),
        sa.Column("time_slot", sa.String(), nullable=False),
        sa.Column("reason", sa.Text()),
        sa.Column("status", sa.String(), nullable=False),
        # State machine 5.5: only PENDING, CONFIRMED and CANCELLED.
        sa.CheckConstraint("status IN ('PENDING', 'CONFIRMED', 'CANCELLED')", name="ck_appointment_status"),
    )


def downgrade() -> None:
    op.drop_table("appointment")
