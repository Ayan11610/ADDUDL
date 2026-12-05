# ADDUDL: rules for Claude Code

ADDUDL (Alzheimer's Disease Detection Using Deep Learning) is a final-year project at COMSATS University Islamabad, Wah Campus. Developers (they build and commit in this repository): **Ayan** and **Muhammad Yahya**. Presenting team (named on the SRDS, present the project at evaluations): Syeda Ishwah Zahra (FA23-BSE-009) and Zainab Shehzadi (FA23-BSE-117). Supervisor: Dr. Muhammad Bilal. The project, repository and documents are called **ADDUDL**; the web app itself is called **ADDS** (Alzheimer's Disease Detection System), so every screen, email, page title and the logo say ADDS. It is a web platform for patients, doctors and an admin: cognitive screening, brain MRI upload, AI-based staging (CN, EMCI, LMCI, MCI) with Grad-CAM, doctor review and reports. The 8th-semester viva checks the running system against the SRDS diagrams, so the code must match the documents.

The project has 11 modules (`docs/MODULES.md`). We are building **Phase 1** (7th semester): **module 1** User Authentication and Profile, **module 2** Appointment Management, **module 3** AI-Based Cognitive Screening / Expert System (rule-based for now), **module 4** MRI Upload and Validation and the Phase 1 part of **module 11** Database and Cloud Storage, plus the public site and the global states they need. There is **no AI** in Phase 1: no model, preprocessing, predictions, Grad-CAM, LLM, case review, reports, feedback or assessment history (modules 5 to 10, 8th semester).

The two developers, Ayan and Muhammad Yahya, work on this repository **one at a time**. Commits, `PROGRESS.md` entries and work splits use their names, never the presenting team's. Whoever works pulls first and commits when done, so the other person's Claude Code continues from the same `PROGRESS.md`. See section 7.

## 1. Start of every session

Do these in order before writing any code:

1. Run `git status` and `git pull` (ask the user first if there are local changes). The other team member may have pushed new work and an updated `PROGRESS.md`.
2. Read `PROGRESS.md`. The newest entry says where the last session stopped, who ran it, and what comes next. Do not redo work it marks as done.
3. Read `docs/PHASE-1-PLAN.md` and find the next unfinished feature (or the one the user names). `docs/MODULES.md` says which module it belongs to.
4. Read `docs/DECISIONS.md`. If the feature depends on an **open** decision, ask the user before building it.
5. For any screen you will build, open its PNG and HTML in `docs/design/screens/` (index with phase and notes: `docs/SCREENS.md`). For any flow, open the matching SRDS diagrams in `docs/reference/diagrams/`.
6. Tell the user in a few lines: what was done last time, what you plan to do now, and any question you need answered. Wait for their go-ahead before large work.

The command `/start` runs these steps. `/wrap-up` runs sections 6 and 7.

## 2. Sources of truth (in this order)

1. **What the user says in this session.**
2. `docs/DECISIONS.md`: the team's decisions. Where they differ from the SRDS or the designs, the decision wins.
3. `docs/DATASET.md`: the MRI dataset decision (Option B now: the screening decides CN, uploads are gated on a flagged screening).
4. `docs/reference/ADDUDL-SRDS_V1.pdf` (text copy `ADDUDL-SRDS_V1.txt`): requirements SFR-001 to SFR-022, use cases UC-01 to UC-12, NFRs. The SRDS text says ADDS; that is the app's name.
5. **The SRDS diagrams** in `docs/reference/diagrams/` (index with figure numbers, pages, Phase 1 scope and the key facts: `docs/reference/diagrams/README.md`). They carry the same weight as the SRDS text. The viva compares the running system against them, so code must follow them:
   - **Class diagram (fig 5.3) and ERD (fig 5.4):** entity, attribute and relationship names, multiplicities and the database schema. Every model and migration must trace back to these. **The data model follows the ERD strictly** (team decision): only its entities and attributes, plus foreign keys for its relationships. No extra tables or implementation columns.
   - **Use case diagrams (figs 3.1 to 3.13):** which actor can do what. Permissions and the features each role sees come from here.
   - **Sequence diagrams (figs 5.4.1 to 5.4.12):** the order of steps in each flow, which component calls which, and the success and error paths. Build routes, services and screens to follow the same order and messages.
   - **State machine (fig 5.5):** the allowed states and transitions (login, screening, MRI acquisition, appointment handling). Do not add states or transitions that are not drawn: appointments are only `PENDING`, `CONFIRMED` and `CANCELLED`.
   - **Activity diagram (fig 5.6):** the overall user flow and decision points.
   - **Package (fig 5.1), deployment (fig 5.2) and system design (fig 2.1):** module boundaries and how frontend, backend, database and AI services connect.
   - Before building any feature, open its diagrams (use case + sequence at minimum, plus class/ERD if it touches data) and say in your plan which figures you followed. Build only the parts the README marks as Phase 1.
   - If a diagram disagrees with the SRDS text or with another diagram, stop and ask; do not pick one yourself.
6. `docs/design/`: the Natural Sage design system, the logo and the screen designs (`docs/SCREENS.md` says which boards are built now and what to leave out of each).

Use the SRDS names in code: `User` (table `app_user`), `Patient`, `Doctor`, `Admin`, `Questionnaire`, `ScreeningQuestion`, `ScreeningEngine`, `CognitiveScreening`, `MRIScan`, `Appointment`, and their attribute names (`accountStatus`, `mriRecommended`, `scanStatus`, `timeSlot` ...). In Python and SQL use the snake_case form (`account_status`, `mri_recommended`). Do not invent entities, fields, screens or features that are not in these documents.

**The SRDS stays unchanged.** Use the diagrams as they are. Do not suggest optional diagram changes. Only if a feature would lose functionality without a change, stop and ask, and explain the smallest change that would cover it.

## 3. Never decide alone

You are working for the person running this session. **Do not make choices for them.**

- Ask only what is needed to build the current feature. Leave questions about later features until they are built, and skip optional recommendations.
- Wait for a clear go-ahead before writing code. Answering questions is not a go-ahead.
- If something is ambiguous, missing, or contradicts another document, stop and ask. Give 2 or 3 options and say which you recommend and why.
- If you believe a change to the documents or the design is needed (an extra field, a different flow, a new library, a different validation rule), explain why and **wait for approval**. Do not build it first.
- Open decisions are listed in `docs/DECISIONS.md`. Never pick one of them yourself, even if a default seems obvious.
- When the user answers, record the answer in `docs/DECISIONS.md` (who decided, date) and in `PROGRESS.md`.
- Adding a dependency, changing the folder structure, changing the database schema or an API contract all count as choices: ask first.

## 4. UI must match the design exactly

- The boards in `docs/design/screens/` (Natural Sage) are **final** (with the sage brain logo). Build each React screen to match its PNG: same layout, text, order, spacing, states and copy, **except** the parts `docs/SCREENS.md` notes as left out (data the ERD does not store, 8th-semester parts, not-built features). Leave those parts out cleanly; do not invent a replacement look.
- Style the frontend with **plain CSS** only: no Tailwind, CSS frameworks, CSS-in-JS, Sass or UI component libraries. Copy `docs/design/tokens.css` and the rules you need from the screen stylesheet `docs/design/adds-screens.css` into `frontend/src/styles/` and build on their classes (see `docs/design/implementation.md`). Do not hard-code colours, sizes or fonts that exist as variables.
- `adds-screens.css` was recoloured in a second pass, so the rules at the end override earlier ones (many with `!important`). Build the **final** look shown in the PNGs cleanly; do not copy stacked overrides.
- Read `docs/design/design-guidelines.md` and `docs/design/implementation.md` before the first UI task. Where they differ from the boards, follow the boards.
- Logo: the files and rules in `docs/design/assets/logo/` (`LOGO.md`). Font: Plus Jakarta Sans (IDs too). Icons: copy the inline SVG paths from the board HTML into one `Icon` component; ask before adding an icon library.
- Navigation items for 8th-semester and not-built features are hidden.
- **No dummy or sample MRI images in the frontend or in `public/`.** MRI images only come from uploads, served by the backend. The dark "Image placeholder" box in the boards marks where a real scan appears. When you need images for checking, generate them in a temporary folder outside the repository and never commit them.
- Use Playwright to open every screen and state you built, take screenshots, and compare them with the PNGs. Fix any difference and check again before reporting (section 6).
- If a screen or state you need has no design (for example, the upload-gate message, D10), or a design conflicts with the documents, ask. Do not improvise a new look.

## 5. Code quality

Full rules: `docs/CONVENTIONS.md`. The short version:

- Clean, minimal, readable code. No dead code, no commented-out code, no placeholder `TODO`s left behind, no unused imports, no "just in case" abstractions.
- **Files stay small: aim for 100 to 200 lines, never more than about 250.** Split by responsibility when a file grows.
- Follow the folder structure in `docs/CONVENTIONS.md`. One component per file, one router per resource, business rules in services, not in routes or components.
- Comments explain **why**, not what. Add a short header comment to each module, and comments where a rule comes from a document (for example `# UC-06: only the doctor confirms; state machine 5.5`).
- Enforce permissions on the **backend** (role, account status, ownership, verified doctor, the upload gate); the frontend only hides what the user cannot do.
- The browser uses Supabase only for authentication; all data goes through FastAPI (SRDS 3.3.4.2.1). The Supabase service role key never leaves the backend.
- No secrets in code or git. Use `.env` (with `.env.example` committed).
- **No test files in the project folder:** no `tests/` or `e2e/` folders, `*.test.jsx` files, fixtures, test scripts in `package.json`, or test runner setup (including test dependencies). See section 6.

## 6. Verify everything yourself, then record it

The user does not test in the browser. Never give them test steps. After every task, before you tell the user it is done:

1. **Check the frontend.** Use Playwright to open every screen and flow you built, take screenshots, and compare them with the PNGs in `docs/design/screens/png/` (layout, text, spacing, states).
2. **Check the backend.** Call the endpoints you built or changed. Cover success, invalid input, not signed in (401) and access denied (403: wrong role, not the owner, blocked, unverified doctor, upload gate).
3. **Fix and check again.** If something does not match or fails, fix it and repeat the check before reporting. Never skip or weaken a check to get a pass.
4. **Keep all testing outside the repository.** Put Playwright, temporary scripts, generated MRI images and screenshots in a temporary folder outside the project. Delete the scripts and images after checking, and the screenshots after reporting. Delete the temporary users, rows and Storage objects you created in Supabase. Nothing related to testing is ever committed.
5. **Report honestly:** what you checked, what passed and what failed, with screenshots where useful. If you could not check something, say so.
6. **Check against the plan:** go through the feature's "Claude Code verifies" line in `docs/PHASE-1-PLAN.md`, tick the acceptance criteria you met, and say which are still open.
7. **Update `PROGRESS.md`** (newest entry at the top, format inside the file). Do this at the end of **every** prompt that changed code or docs, not only at the end of the session, so the next person can pick up from it even if the session ends suddenly.

## 7. Git and GitHub (two people, one at a time)

- **Commit when the user is satisfied.** When the user confirms a piece of work is done (your checks pass, and they are happy with the result), propose a commit. Each commit includes the code and the updated `PROGRESS.md` and `docs/` files, so whoever pulls next sees the same state.
- **Commit messages are short and clean:** one line, imperative, under about 60 characters, saying what changed. For example `Add screening scoring rules` or `Fix upload gate for doctors`. Add a short body only if the reason is not obvious.
- **No attribution of any kind** in commits or pull requests: no "Co-Authored-By", no "Generated with Claude Code", no AI mentions, no emoji. (`.claude/settings.json` turns the automatic lines off; do not add them by hand either.)
- **Never push, open a pull request, merge, force-push or create or delete a remote branch without asking the user in the terminal first**, every time. Show what will be pushed (branch and commits) and wait for a clear yes. Committing locally is fine once the user has agreed the work is done.
- Before ending a session, make sure the user knows whether their work is committed and pushed. Unpushed work blocks the other team member.
- Never commit anything related to testing (section 6). Before each commit, check that no test files, test setup, screenshots or test images are included.
- Never commit `.env`, uploads, `node_modules`, build output or local databases. The kit's `.gitignore` covers these; ask before changing it.
- If `git pull` brings in conflicts, stop and ask; do not resolve them by discarding someone's work.

## 8. Scope guard

Not in Phase 1 (do not build, even partly): modules 5 to 10 and the 8th-semester part of module 11, that is MRI preprocessing, the classification model, predictions and confidence scores, Grad-CAM or any heatmap, the "Analyse" / "Run analysis" actions, the LLM (screening explanation or reports), doctor case review and clinical remarks (UC-09), medical reports and PDF download (UC-10), feedback (UC-11), assessment history and comparisons (UC-12), the admin statistics, activity log and settings pages, the `Feedback`, `Consultation`, `Prediction`, `ExplainabilityMap`, `MedicalReport`, `MRIPreprocessor` and `ClassificationModel` tables, and `shared/classes.json`. Also never build (team decisions): doctor availability management, notifications and notification settings, licence file upload, questionnaire management, appointment decline, doctor cancel or "completed", privacy-and-data export or account deletion, scan deletion. If a task seems to need one of these, ask.

## 9. Stack (from `docs/DECISIONS.md`)

- Frontend: React (JavaScript) with Vite and React Router, styled with plain CSS. Supabase JS client for authentication only.
- Backend: Python, FastAPI, SQLAlchemy, Alembic migrations, Pydantic. Verifies Supabase access tokens.
- Database, auth and storage: Supabase (hosted PostgreSQL, Supabase Auth, a private Storage bucket for MRI files). No local PostgreSQL.
- No Docker, containers or Compose files anywhere in the project.
- MRI file checks: Pillow (formats and limits: D2).
- REST over HTTPS with JSON, role-based access control on every route.
- Deployment: decided later (likely Vercel for the frontend and Render for the backend).

Testing tools such as Playwright stay outside the repository (section 6). ESLint, Prettier and ruff are not used. Ask before adding any other tool.

## 10. How to talk to the user

- Plain, short messages. Lead with what you did or what you need.
- When you need a decision, ask one clear question with options and your recommendation.
- Never claim something works without having run it.
