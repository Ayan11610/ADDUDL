# ADDUDL

Alzheimer's Disease Detection Using Deep Learning. Final-year project, COMSATS University Islamabad, Wah Campus. The web app it builds is called **ADDS** (Alzheimer's Disease Detection System): patients take a cognitive screening, upload brain MRI scans and book doctors, and doctors review AI-assisted results.

Developers: Ayan and Muhammad Yahya. Presenting team (SRDS): Syeda Ishwah Zahra (FA23-BSE-009) and Zainab Shehzadi (FA23-BSE-117). Supervisor: Dr. Muhammad Bilal.

## Status

Phase 1 (7th semester) is being built: modules 1 (accounts), 2 (appointments), 3 (cognitive screening), 4 (MRI upload and validation) and 11 (database and storage), without AI. Phase 2 (8th semester) adds modules 5 to 10. Modules: `docs/MODULES.md`. Plan: `docs/PHASE-1-PLAN.md`. Progress: `PROGRESS.md`.

## Working with Claude Code

1. Clone the repository and open it in Claude Code.
2. Run `/start`. Claude Code pulls, reads the progress log, the plan and the decisions, and proposes the next step.
3. When a piece of work is done, run `/wrap-up`. Claude Code verifies it, updates `PROGRESS.md` and offers a commit.

The rules Claude Code follows are in `CLAUDE.md`; everything else is in `docs/` (start with `docs/README.md`).

## Stack

React (JavaScript, Vite, plain CSS, Natural Sage design) · FastAPI (Python) · Supabase (PostgreSQL, Auth, Storage).

Install and run commands are added here in F0 (project setup).
