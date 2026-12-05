# ADDUDL docs

Everything Claude Code (and the team) needs to build Phase 1. `CLAUDE.md` in the project root says how to use it.

| File | What it is |
| --- | --- |
| `../PROGRESS.md` | Progress log. Read first, update after every prompt. |
| `MODULES.md` | The 11 modules, their SRDS requirements and diagrams, and which phase builds each. |
| `PHASE-1-PLAN.md` | Phase 1 scope (modules 1, 2, 3, 4, 11), data model (strictly the ERD), API, build order, features F0 to F16 with acceptance criteria and what Claude Code verifies. |
| `DECISIONS.md` | Team decisions (4 Dec and 30 Nov 2026) and the open decisions Claude Code asks about when building the feature. |
| `DATASET.md` | The MRI dataset decision: Option B now (Kaggle 4-stage dataset, screening decides CN, uploads gated on a flagged screening), Option A later (a dataset with CN). |
| `CONVENTIONS.md` | Folder structure, code style, file size limits, how Claude Code verifies its work, git. |
| `SCREENS.md` | Index of all 196 boards: code, title, module, phase (7th, 8th, not built), feature and notes on what to leave out. |
| `reference/` | The SRDS V1 (`ADDUDL-SRDS_V1.pdf`, plus a text copy for quick search). |
| `reference/diagrams/` | Every SRDS figure as a PNG (checked against the PDF), with an index by module, Phase 1 scope and the key facts to keep. |
| `design/` | Natural Sage design system: `design-guidelines.md`, `implementation.md`, `tokens.json`, `tokens.css`, `adds-screens.css` (the boards' stylesheet). |
| `design/assets/logo/` | ADDS brain logo in sage (SVG and PNG) and `LOGO.md` with usage rules. |
| `design/screens/` | All boards as PNG, static HTML and source (see `SCREENS.md`). |

Naming: the project and these documents are **ADDUDL**; the app users see is **ADDS** (logo, screens, emails). The SRDS text says ADDS.

Reading order for a new session: `PROGRESS.md`, `PHASE-1-PLAN.md`, `DECISIONS.md`, then the boards and SRDS diagrams for the feature at hand.

Online versions (team access only): design canvas "ADDS · All screens · Natural Sage" https://claude.ai/artifact/THNCoqnPDyyErYyGPXkinJ (still shows the old half-disc logo; the kit copies have the brain logo).
