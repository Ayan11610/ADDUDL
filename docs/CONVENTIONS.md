# ADDUDL code conventions

How code is organised, written and checked. `CLAUDE.md` has the short version; this file has the detail. Tools follow the decisions in `docs/DECISIONS.md`.

## 1. Repository layout

One repository with the frontend and backend side by side. It contains no test files, fixtures, test scripts or test runner setup (section 3).

```
ADDUDL/
├── CLAUDE.md                 rules for Claude Code
├── PROGRESS.md               progress log, updated every prompt
├── README.md                 how to install and run
├── docs/                     plan, decisions, dataset, SRDS, design (this folder)
├── frontend/
└── backend/
```

### Frontend (React + Vite, JavaScript, plain CSS)

```
frontend/
├── index.html
├── package.json
├── vite.config.js
├── .env.example              VITE_API_URL, VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
├── public/                   favicon.svg and the logo PNGs it needs (no MRI images, ever)
└── src/
    ├── main.jsx              mounts the app
    ├── App.jsx               providers + router
    ├── routes/               route table and guards (RequireAuth, RequireRole, RequireVerifiedDoctor)
    ├── api/                  one file per backend resource: screenings.js, scans.js, appointments.js ...
    │   └── client.js         fetch wrapper: base URL, Supabase access token, error shape
    ├── auth/                 Supabase client, auth context, idle-session timer, useAuth hook
    ├── components/
    │   ├── ui/               Button, Field, Select, StatusBadge, Avatar, Card, Table, Dialog, Toast, EmptyState, Icon, Logo ...
    │   └── layout/           AppShell, Sidebar, Topbar, PublicHeader, PublicFooter, AuthLayout
    ├── features/             one folder per area, holding its pages and pieces
    │   ├── public/           LandingPage, AboutPage, FindDoctorPublicPage ...
    │   ├── auth/             LoginPage, AdminLoginPage, RegisterRolePage, RegisterPatientPage ...
    │   ├── dashboard/        PatientDashboard, DoctorDashboard, AdminDashboard
    │   ├── screening/
    │   ├── scans/            upload, list, viewer
    │   ├── doctors/          find a doctor, doctor profile, booking
    │   ├── appointments/
    │   ├── patients/         doctor's patients
    │   ├── profile/
    │   ├── admin/            verifications/, users/ (feedback/, stats/, activity/, settings/ come in the 8th)
    │   └── errors/           NotFound, AccessDenied, ServerError ...
    ├── hooks/                shared hooks (useDebounce, useUnsavedChanges ...)
    ├── lib/                  pure helpers: formatDate, validators, password rules
    ├── assets/logo/          logo SVGs from docs/design/assets/logo
    └── styles/               tokens.css, screens.css (split by area if large), app.css
```

- Name screen components after the board and put its code in the top comment: `LoginPage` (`auth-Login`, AUTH-01), `ScreeningResultPage` (`pat-ScreeningResult`, PAT-09).
- The Supabase JS client is used **only** in `src/auth/` for sign up, sign in, sign out, email verification and password reset. Everything else calls FastAPI through `src/api/`.

### Backend (FastAPI, Python)

```
backend/
├── pyproject.toml
├── .env.example              DATABASE_URL, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_JWT_SECRET,
│                             ADMIN_*, MRI_* limits, MRI_UPLOAD_REQUIRES_FLAGGED_SCREENING, CLINIC_*, SESSION_*, FRONTEND_ORIGIN
├── alembic.ini
├── alembic/versions/         one migration per schema change
└── app/
    ├── main.py               creates the app, mounts routers, CORS
    ├── core/                 config.py (settings from .env), security.py (Supabase JWT check), errors.py
    ├── db/                   session.py, base.py
    ├── models/               SQLAlchemy models following the ERD: app_user.py, patient.py, doctor.py, admin.py,
    │                         questionnaire.py, screening_question.py, screening_engine.py, cognitive_screening.py,
    │                         mri_scan.py, appointment.py (8th-semester models come later)
    ├── schemas/              Pydantic request/response models, one file per resource
    ├── api/
    │   ├── deps.py           current_user, require_role, require_active, require_verified_doctor
    │   └── routes/           me.py, screenings.py, scans.py, doctors.py, appointments.py, doctor_patients.py,
    │                         admin_*.py
    ├── services/             business rules: account_service.py, screening_engine.py, scan_validation.py,
    │                         scan_storage.py, upload_gate.py, slot_service.py, appointment_service.py,
    │                         id_service.py
    └── scripts/              seed_admin.py, seed_questionnaire.py, demo data
```

- Routes stay thin: parse input, call a service, return a schema. Rules (ownership, status checks, the upload gate, appointment transitions) live in services.
- Method names follow the class diagram where they exist: `validate_responses`, `evaluate_responses`, `determine_risk_level`, `recommend_mri`, `save_result`, `validate_scan`, `update_status`, `check_availability`, `book`, `confirm`, `cancel`, `verify_doctor`, `update_account_status`.
- The upload gate lives in one place (`services/upload_gate.py`) and reads `MRI_UPLOAD_REQUIRES_FLAGGED_SCREENING`.
- Appointment transitions live in one place (`services/appointment_service.py`) and allow only the transitions in state machine 5.5.

## 2. Writing code

- **Small files.** Aim for 100 to 200 lines; split anything that passes about 250. One React component per file. One router per resource.
- **Minimal.** Build what the plan asks for, nothing more. No speculative options, wrappers or generic helpers used once. No dead code, commented-out code or leftover `console.log`/`print`.
- **Names** say what things are: `confirmAppointment`, `ScreeningResultPage`, `validate_file_type`. SRDS names for domain objects (`CognitiveScreening`, `MRIScan`, `Appointment`); snake_case in Python and SQL (`cognitive_screening`, `mri_recommended`).
- **Comments** explain why. Each file starts with one or two lines saying what it is for and which UC/SFR/board it serves. Cite the source of a rule: `# DATASET.md: upload only after a flagged screening`.
- **Errors.** The API returns `{ "detail": "...", "code": "..." }` with the right HTTP status (for example `403` with `code: "SCREENING_REQUIRED"` for the upload gate). The UI shows the exact messages from the designs.
- **Security.** Verify the Supabase JWT on every protected route; check role, account status and ownership in the backend; validate every input with Pydantic; keep the Storage bucket private and serve images through the backend; use random object names for uploads. Never log passwords, tokens or file contents. The service role key stays in the backend `.env` only.
- **Text and dates** follow `docs/design/design-guidelines.md`: few words, sentence case, verb-first buttons, no exclamation marks, `24 Nov 2026`, `10:30`.
- **Formatting:** keep the style consistent. ESLint, Prettier and ruff are not used.

## 3. Testing

Claude Code checks everything itself after each task. The user does not test in the browser and is never given test steps.

| Area | How Claude Code checks it | What to cover |
| --- | --- | --- |
| Screens | Playwright screenshots compared with `docs/design/screens/png/` | Layout, text, spacing and every state built |
| User flows | Playwright with the real frontend and backend | Forms, validation messages, route guards and every flow built |
| Backend endpoints | Requests to the running API | Success, validation errors, 401 not signed in, 403 wrong role, not the owner, blocked or unverified |
| Backend rules | Requests to the API, or temporary scripts outside the repository | Account statuses, screening scores, the upload gate, each file validation rule, slot generation, appointment transitions |

- If a check fails or a screen does not match, fix it and run the check again before reporting.
- **No test files go in the project folder:** no `tests/` or `e2e/` folders, `*.test.jsx` files, fixtures, test scripts in `package.json`, or test runner setup (including test dependencies). Nothing related to testing is ever committed.
- Install Playwright, write temporary scripts and save screenshots in a temporary folder outside the repository. Delete the scripts after checking, and the screenshots after reporting.
- When MRI images are needed, generate them in that temporary folder (valid PNG/JPEG, too large, corrupt, wrong type disguised by extension, too small). Delete them after checking and never commit them.
- Supabase is shared by the team. Use clearly named temporary users and records, and afterwards delete only what you created (rows, Auth users and Storage objects).
- Do not send real emails to real people during checks. Use temporary test addresses or a stand-in outside the repository, and say what was not checked with the real service.
- Report honestly: what was checked, what passed and what failed, with screenshots where useful.

## 4. Git and GitHub

The two developers (Ayan and Muhammad Yahya) work one at a time on the same GitHub repository.

1. **Start:** `git status`, then `git pull` (ask first if there are local changes). Read `PROGRESS.md`.
2. **Work:** build, verify (section 3), update `PROGRESS.md` after every prompt.
3. **Finish:** when the user is satisfied, commit the code, `PROGRESS.md` and any changed `docs/` together. Never include test files.
4. **Hand over:** ask the user before pushing. After the push, the other member pulls and continues from `PROGRESS.md`.

Commit messages:
- One line, imperative, under about 60 characters: `Add screening scoring rules`, `Fix upload gate for doctors`, `Add appointment reschedule`.
- A short body only when the reason is not obvious.
- No "Co-Authored-By", no "Generated with Claude Code", no AI mentions, no emoji. `.claude/settings.json` disables the automatic attribution lines.

Pushing and pull requests:
- Never push, open or merge a pull request, force-push, or create or delete a remote branch without asking the user in the terminal first. `.claude/settings.json` makes Claude Code ask for these commands.
- If the team decides to use branches and pull requests, record that in `docs/DECISIONS.md` and follow it.

Never commit anything related to testing, `.env`, uploaded files, `node_modules`, build output or local databases. If a pull brings conflicts, stop and ask.
