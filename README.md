# ADDUDL

Alzheimer's Disease Detection Using Deep Learning. Final-year project, COMSATS University Islamabad, Wah Campus. The web app it builds is called **ADDS** (Alzheimer's Disease Detection System): patients take a cognitive screening, upload brain MRI scans and book doctors, and doctors review AI-assisted results.


## Status

Phase 1 (7th semester) is being built: modules 1 (accounts), 2 (appointments), 3 (cognitive screening), 4 (MRI upload and validation) and 11 (database and storage), without AI. Phase 2 (8th semester) adds modules 5 to 10. Modules: `docs/MODULES.md`. Plan: `docs/PHASE-1-PLAN.md`. Progress: `PROGRESS.md`.

## Working with Claude Code

1. Clone the repository and open it in Claude Code.
2. Run `/start`. Claude Code pulls, reads the progress log, the plan and the decisions, and proposes the next step.
3. When a piece of work is done, run `/wrap-up`. Claude Code verifies it, updates `PROGRESS.md` and offers a commit.

The rules Claude Code follows are in `CLAUDE.md`; everything else is in `docs/` (start with `docs/README.md`).

## Stack

React (JavaScript, Vite, plain CSS, Natural Sage design) · FastAPI (Python) · Supabase (PostgreSQL, Auth, Storage).

## Install and run

You need Python 3.12 or newer, Node.js 20 or newer, and access to the team's Supabase project.

### 1. Backend (FastAPI)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate            # Windows: .venv\Scripts\activate
pip install -e .
cp .env.example .env                 # then fill in the Supabase values and the first admin
```

First time only, against the Supabase project:

```bash
alembic upgrade head                      # creates the Phase 1 tables
python -m app.scripts.setup_storage       # creates the private mri-scans bucket
python -m app.scripts.seed_admin          # creates the first admin from .env
python -m app.scripts.seed_questionnaire  # seeds the screening questionnaire (placeholder until D1)
python -m app.scripts.apply_auth_emails   # ADDS verification and reset emails, Gmail sender (needs SMTP_* and SUPABASE_ACCESS_TOKEN)
```

Run the API (http://localhost:8000, check http://localhost:8000/health):

```bash
uvicorn app.main:app --reload
```

### 2. Frontend (React + Vite)

```bash
cd frontend
npm install
cp .env.example .env                 # then fill in the Supabase URL and anon key
npm run dev                          # http://localhost:5173
```

`.env` files hold secrets and are never committed. The Supabase service role key goes only in `backend/.env`.
