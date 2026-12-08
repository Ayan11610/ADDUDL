"""Revoke the anon and authenticated roles' access to ADDS's tables (F16, decided 8 Dec 2026).

The browser holds Supabase's anon key for sign-in only; all data goes through FastAPI, which
connects as the database owner (SRDS 3.3.4.2.1). Without row level security, any right those roles
keep on the public schema could be used through Supabase's REST API, so they keep none, also on
tables made later. No table or column changes.

Revision ID: 0011
Revises: 0010
Create Date: 2026-12-08
"""
from alembic import op

revision = "0011"
down_revision = "0010"
branch_labels = None
depends_on = None

ROLES = "anon, authenticated"
# The rights these roles had before (Supabase's defaults for tables the owner creates).
EARLIER_RIGHTS = "REFERENCES, TRIGGER, TRUNCATE"


def upgrade() -> None:
    op.execute(f"REVOKE ALL ON ALL TABLES IN SCHEMA public FROM {ROLES}")
    op.execute(f"REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM {ROLES}")
    op.execute(f"ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM {ROLES}")
    op.execute(f"ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON SEQUENCES FROM {ROLES}")


def downgrade() -> None:
    op.execute(f"GRANT {EARLIER_RIGHTS} ON ALL TABLES IN SCHEMA public TO {ROLES}")
    op.execute(f"ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT {EARLIER_RIGHTS} ON TABLES TO {ROLES}")
