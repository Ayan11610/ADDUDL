"""Create mri_scan: MRIScan (ERD 5.4): Patient UPLOADS it; uploaded_by is the uploading user.

Revision ID: 0009
Revises: 0008
Create Date: 2026-12-05
"""
from alembic import op
import sqlalchemy as sa

revision = "0009"
down_revision = "0008"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "mri_scan",
        sa.Column("scan_id", sa.String(), primary_key=True),
        sa.Column("patient_id", sa.String(), sa.ForeignKey("patient.patient_id", ondelete="CASCADE"), nullable=False),
        sa.Column("uploaded_by", sa.String(), sa.ForeignKey("app_user.user_id"), nullable=False),
        sa.Column("file_path", sa.String(), nullable=False),
        sa.Column("file_format", sa.String(), nullable=False),
        sa.Column("file_size", sa.Float(), nullable=False),
        sa.Column("scan_status", sa.String(), nullable=False),
        sa.Column("uploaded_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("mri_scan")
