# ADDUDL progress log

Claude Code updates this file at the end of every prompt that changes code or docs. Anyone starting a new session pulls the repository and reads it first.

The team works one person at a time. This file is committed together with the code it describes, so after `git pull` the next person (and their Claude Code) continues exactly where the last one stopped.

- Newest entry goes **at the top** of the log.
- Keep each entry short and factual. Link files and summarise what was verified; do not paste code.
- The status table below is kept current (update it in the same edit).

## Current status

| # | Module | Phase 1 feature (see docs/PHASE-1-PLAN.md) | Status | Last touched |
| --- | --- | --- | --- | --- |
| F0 | 11 | Project setup, database and storage | Done | 2026-12-05 Ayan |
| F1 | 1 | Login, logout, sessions, role routing | Not started | |
| F2 | 1 | Registration and email verification | Not started | |
| F3 | 1 | Password reset and change password | Not started | |
| F4 | 1 | Profiles | Not started | |
| F5 | 1 | Doctor verification | Not started | |
| F6 | 1 | User account management | Not started | |
| F7 | 1 | Dashboards and navigation | Not started | |
| F8 | 3 | Cognitive screening | Not started | |
| F9 | 4 | MRI upload and validation (gated) | Not started | |
| F10 | 4 | MRI scan list and viewer | Not started | |
| F11 | 2 | Find a doctor and booking | Not started | |
| F12 | 2 | Appointments | Not started | |
| F13 | 2 | Doctor: my patients | Not started | |
| F14 | Site | Public website | Not started | |
| F15 | All | Global states, dialogs, toasts | Not started | |
| F16 | All | Hardening, demo data, deployment dry run | Not started | |

Status values: Not started, In progress, Blocked (say on what), Done (all acceptance criteria met and verified by Claude Code).

## Open questions waiting for the team

List anything Claude Code asked that has not been answered yet. Remove it once the answer is in `docs/DECISIONS.md`.

- Database exposure without RLS (decided 5 Dec 2026): before deployment, choose how to stop the anon key reaching the tables through Supabase's REST API (for example revoke the anon and authenticated grants on the public tables, or turn off the Data API in the Supabase dashboard).
- D1 (screening questions and scoring): the team writes the 20 questions and weights (score out of 30) before F8; F0 seeds placeholders until then.
- D17 (legal page text) before F14.
- Dataset open actions (`docs/DATASET.md`) are for the team and the supervisor; they do not block Phase 1.

## Log

<!--
Copy this block for each new entry, newest first.

### YYYY-MM-DD HH:MM (time zone) · <developer: Ayan or Muhammad Yahya> · <feature IDs>

**Asked:** what the user asked for, in one line.
**Done:**
- what was built or changed, with the main files
**Verified by Claude Code:** the screens and flows (compared with which PNGs) and endpoints checked, including access-denied cases. Say what passed, what failed and what was not checked. Keep screenshots out of the repository.
**Decisions:** any decision the user made (also recorded in docs/DECISIONS.md), or "none".
**Plan check:** acceptance criteria ticked; criteria still open.
**Git:** "not committed", "committed <short hash>: <message>", or "committed and pushed to <branch>".
**Next:** the very next step, so a new session can start from it.
-->

### 2026-12-05 (PKT) · Ayan · F0

**Asked:** build F0 (project setup) per the plan; answered the F0 questions; then split the migrations per table, drop row level security, and run the setup against the new Supabase project.
**Done:**
- Backend (`backend/`): FastAPI app with `GET /health` and `GET /me` (protected); settings from `.env`; Supabase token check with the project JWKS keys (`app/core/security.py`); `{detail, code}` errors; SQLAlchemy models for the 10 Phase 1 ERD tables; ten Alembic migrations, one per table (`0001_create_app_user` to `0010_create_appointment`), with check constraints for role, account status and appointment status; no RLS; display IDs per D13 (`app/services/id_service.py`, numbers from 1001); scripts `setup_storage`, `seed_admin`, `seed_questionnaire` (placeholder questions until D1, IDs `QN-1`, `QN-1-Q01`.., engine `ENG-1`).
- Frontend (`frontend/`): Vite + React + React Router; tokens and the screen rules (sage overrides folded in) split into `styles/`; Plus Jakarta Sans; logo, favicon and `Logo` component; `AuthLayout` and the `LoginPage` screen (auth-Login). The login form does not sign in yet; F1 connects it.
- `README.md` install and run steps; `.env.example` for backend and frontend (backend example now says `SUPABASE_URL` is the bare project URL; the local `.env` had `/rest/v1/` at the end and was corrected).
- Supabase: tables created, bucket `mri-scans` private, first admin `ADM-1001` seeded, placeholder questionnaire seeded.
- Docs: decisions recorded in `docs/DECISIONS.md`; `CONVENTIONS.md` and `PHASE-1-PLAN.md` updated (no JWT secret; `engine_id` on `screening_question`).
**Verified by Claude Code:** On Supabase: all ten migrations up, down and up again; `alembic check` finds no difference between models and migrations; RLS off on every table; admin `ADM-1001` is ADMIN/ACTIVE/FULL; questionnaire `QN-1` with 20 questions and engine `ENG-1`; bucket private (public URL returns 400); the admin signs in through Supabase Auth and the API accepts the real ES256 token (`/me` 200), `/health` 200, `/me` without token 401. Earlier, on a throwaway PostgreSQL and fake key server outside the repo: garbage, wrong-key, expired, wrong-audience and wrong-issuer tokens 401, valid token without an account 403, CORS allows only the frontend origin, the README followed in a clean copy (install, migrate, seed, frontend build; no service key in the build). Login page screenshot vs `auth-Login.png`: matches (only text anti-aliasing differs; email text 1px lower because it is a real input); toggle on state checked. All test files deleted.
**Decisions:** D13, D14, JWKS token check, `engine_id` for SCORES, the libraries, the data model points, one migration per table, no RLS (Ayan, 5 Dec 2026).
**Plan check:** all F0 criteria ticked.
**Git:** committed and pushed to main: `Add project setup with Supabase schema and login page`.
**Next:** F1 (Muhammad Yahya per D14) after `/start`. Both `.env` files are filled locally (frontend: publishable key, same project as the backend); each developer needs their own copies.

### 2026-12-05 (PKT) · Ayan · Setup fix

**Asked:** check the `.claude` folder setup, move it into place and write the `.gitignore`.
**Done:**
- `.claude/` was missing after unzipping; moved it in from `claude-folder-backup/claude-contents` (settings.json, commands/start.md, commands/wrap-up.md) and deleted the backup folder.
- The kit's `.gitignore` was missing; wrote a new one: `.env` files (keeps `.env.example`), node_modules and venvs, build output and Python caches, local uploads and databases, Playwright output, `.claude/settings.local.json`, logs, OS and editor files.
- Correction to the entry below: the repository had no commits yet, and the GitHub remote (`Ayan11610/ADDUDL`) is empty.
**Verified by Claude Code:** `git status` shows `.claude/`, `.gitignore`, `CLAUDE.md`, `PROGRESS.md`, `README.md` and `docs/` as untracked; `.DS_Store` files are ignored.
**Decisions:** Ayan approved writing a new `.gitignore`.
**Plan check:** no features started.
**Git:** committed and pushed to main: `Add project docs and Claude Code setup`.
**Next:** run `/start` for F0 Project setup (confirm D13 and D14).

### 2026-12-05 12:00 (PKT) · Muhammad Yahya (git user) · Starter kit added

**Asked:** set up the ADDUDL repository for Claude Code, following the team's MCDSS reference kit, with the Natural Sage design, the 11 modules and Phase 1 = modules 1, 2, 3, 4 and 11.
**Done:**
- `CLAUDE.md`, `.claude/` (settings with no commit attribution and push/merge asking first, the `/start` and `/wrap-up` commands), this file, `README.md`, `.gitignore` and `docs/`, in the same structure as the MCDSS kit.
- `docs/`: modules (`MODULES.md`), Phase 1 plan (F0 to F16 by module), decisions (team decisions of 30 Nov and 4 to 5 Dec 2026, open decisions D1 to D17), dataset decision, conventions, screen index (196 boards with module, phase and notes), the SRDS V1 (`ADDUDL-SRDS_V1.pdf`) with all 43 figures as PNG (checked against the PDF), the Natural Sage design system, the sage brain logo, and every board as PNG, static HTML and source.
- Naming: project and documents ADDUDL, the app ADDS. Developers Ayan and Muhammad Yahya (commits, this log, work split); presenting team Syeda Ishwah Zahra and Zainab Shehzadi (SRDS).
**Verified by Claude Code:** nothing to run (no code). Boards rendered and spot-checked; diagram files compared with the PDF images; docs cross-checked for old names, colours and feature numbers.
**Decisions:** see "Team decisions" in `docs/DECISIONS.md`.
**Plan check:** no features started.
**Git:** committed: `Add project docs and Claude Code rules` (no remote yet).
**Next:** add the GitHub remote and push, then run `/start` to confirm D13 and D14 (Yahya or Ayan per module) and build F0 Project setup.
