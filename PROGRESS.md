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
| F1 | 1 | Login, logout, sessions, role routing | In progress (landing on PAT-01/PAT-02 waits for F7) | 2026-12-05 Ayan |
| F2 | 1 | Registration and email verification | In progress (ADM-03 listing waits for F5) | 2026-12-05 Ayan |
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

### 2026-12-05 (PKT) · Ayan · F2

**Asked:** build F2, registration and email verification (Ayan builds it instead of Muhammad Yahya).
**Done:**
- Backend: `POST /auth/register/patient` and `POST /auth/register/doctor` (`backend/app/api/routes/auth.py`, `services/registration_service.py`, `schemas/register.py`). They create the Supabase Auth user (which sends the verification email) and the `app_user` and patient or doctor row in one step (sequence 5.4.2). If the profile fails, the Auth user is removed. Patients start ACTIVE; doctors start PENDING with `is_verified` false. Duplicate email → 409 `EMAIL_TAKEN`, checked against our table and Supabase. Field errors → 422 `VALIDATION_ERROR` with one message per field (`core/errors.py`).
- Frontend: `/register` (AUTH-08), `/register/patient` and `/register/doctor` (two steps, AUTH-09 to AUTH-12), `/register/done` (AUTH-13 or AUTH-14), `/email-verified` (AUTH-16a or AUTH-16b), `/verify-email` (AUTH-15). Pages in `features/auth/`, rules in `lib/validators.js`, new UI pieces `Field`, `StepBar`, `StatusPanel`, styles in `styles/register.css`. The email link returns to `/email-verified?email=…`; the tokens Supabase adds are dropped and the user logs in themselves.
**Verified by Claude Code:** API on real Supabase: field errors (name, email, password length and number, age, gender, Pakistani phone, PMDC format, specialty, missing fields), patient and doctor created with the right rows (P-1001, D-1001), duplicate email (same case, upper case, Auth-only user) → 409, rollback when the profile fails. Verification link redirect lands on `/email-verified` with the email kept; a reused link reports `otp_expired`. Playwright: every F2 screen compared with its PNG (role, patient 1 and 2, doctor 1 and 2, errors, duplicate, success, submitted, check email, verified, expired); fixed the option line height and the doctor password hint. Verified patient logs in to `/patient`; doctor gets "Account pending verification". Not checked: clicking a real signup email (the link was made with the admin API instead); the ADM-03 list (F5). Temporary accounts deleted.
**Decisions:** registration through the backend, D3 fields, field rules (Pakistani phone, PMDC like 12345-N), screen flow, D16 no onboarding (Ayan, 5 Dec 2026; in docs/DECISIONS.md).
**Plan check:** F2 ticked 4 of 5; open: doctors appear in ADM-03 (F5).
**Git:** committed 6e8d099: Add registration and email verification; pushed to main.
**Next:** F3 (password reset and change password).

### 2026-12-05 (PKT) · Ayan · F1 and Auth emails

**Asked:** start the next step (F1) and give the verification and reset emails proper ADDS branding in the designed layout, without filler text.
**Done:**
- Decisions recorded (`docs/DECISIONS.md`): Ayan builds F1; F1 builds the app frame; unverified-email message; D15 Gmail SMTP sender "ADDS"; logo in a public `brand` bucket; templates applied by script; two extra lines in emails.
- Auth emails (applied to Supabase; site URL set to `FRONTEND_ORIGIN` so the links open the React app; test signup and reset emails sent to the team inbox alias and accepted by Gmail SMTP): `backend/app/email_templates/layout.html` (NTF-28 layout, table-based for email clients, copy from the ntf-EmailsPatient board) and `app/scripts/apply_auth_emails.py` (uploads the logo PNG to the public `brand` bucket, applies the "Verify your email" and "Reset your password" templates and the Gmail SMTP sender through the Supabase Management API).
- Backend: `services/account_service.py` (`check_account_status`: PENDING, REJECTED, BLOCKED refused with their own codes); `api/deps.py` (`active_user`, `require_role`); `GET /me` refuses non-active accounts; token check allows 30 s clock leeway (fixed intermittent 401s on fresh tokens).
- Frontend: Supabase client with "Remember me" (localStorage vs sessionStorage); API client that signs out when the backend ends the session; `AuthProvider`; sign-in flow of sequence 5.4.1; LoginPage wired with the AUTH-02 to AUTH-06, AUTH-23 and unverified alerts; AdminLoginPage (AUTH-07); LoggedOutPage (AUTH-22); AccessDeniedPage (ERR-02); `RequireAuth` (login then back to the asked page; other role's page shows ERR-02); app frame (sidebar with the Phase 1 items, top bar breadcrumb, user card, log out dialog); idle timer with ERR-19 warning and timeout (`VITE_SESSION_TIMEOUT_MINUTES`, `VITE_SESSION_WARNING_MINUTES`); dashboard pages with their header only (F7 fills them).
**Verified by Claude Code:** with temporary Supabase accounts (active patient and doctor, pending, rejected, blocked, unverified; deleted afterwards). API: `/me` 200 for active, 403 `ACCOUNT_PENDING`/`ACCOUNT_REJECTED`/`ACCOUNT_BLOCKED`, 401 without or with a bad token; role routes (test-only app outside the repo) 200 for the own role and 403 for the others; blocking a signed-in user makes the same token fail on the next request, re-activating restores it. Playwright: each login state shows its alert (and drops the register line as the boards do); patient, doctor and admin land on their dashboards; admin via main login and admin console; patient refused at the admin console with the neutral error; signed-out `/doctor/patients` goes to login and back after it; patient opening `/admin` sees ERR-02; logout dialog cancel and confirm, AUTH-22, session cleared; blocked while signed in goes to login with the blocked alert; "Remember me" keeps the session over a reload; idle warning counts down, ignores mouse moves, "Stay logged in" resets, timeout shows AUTH-23; rate limit (35 attempts) shows AUTH-06. Pixel diffs against the boards: auth-LoginInvalid, auth-LoginLocked, auth-AdminLogin, auth-LoggedOut, err-403 match (only anti-aliasing and the test email text differ); sidebar matches pat-Navigation minus the hidden items; dialogs match cmp-Dialogs1 and err-SessionWarning; emails rendered locally match ntf-EmailsPatient (plus the two agreed lines) and fit a phone width. Real emails: Supabase read-back shows Gmail SMTP, sender "ADDS", both subjects and templates; logo public; `mri-scans` still private; signup and reset to `<team gmail>+addstest` returned 200 (temporary user deleted). Not checked: how the emails look in the Gmail inbox (Claude Code cannot open it). All test files deleted.
**Decisions:** see above; AUTH-06 keeps Supabase's limit and the board text (Ayan, 5 Dec 2026).
**Plan check:** F1 ticked: login and remember me; admin console; pending, rejected, blocked and unverified; AUTH-06; protected URL and ERR-02 with API 403; logout and idle timeout; blocked session. Open: landing on PAT-01 or PAT-02 (dashboard content and the "new user" choice come with F7).
**Git:** committed and pushed to main (bb5270b: Add login, logout, sessions and role routing).
**Next:** Ayan tests F1 by hand; then commit; then F7 dashboards (Yahya per D14) or F5 (Ayan).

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
