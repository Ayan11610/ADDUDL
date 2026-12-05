# ADDUDL modules

The project has 11 modules. Phase 1 (7th semester) builds modules 1, 2, 3, 4 and the Phase 1 part of 11. Phase 2 (8th semester) builds 5 to 10 and the rest of 11. Decided by the team on 4 Dec 2026.

Each module lists the SRDS requirements (SFR), use cases (UC) and diagrams it follows, and the Phase 1 features (`PHASE-1-PLAN.md`) that build it. Boards per module: the Module column in `SCREENS.md`.

| # | Module | Phase | SRDS | Diagrams | Phase 1 features |
| --- | --- | --- | --- | --- | --- |
| 1 | User Authentication and Profile | 7th | SFR-001, 002, 003, 017, 018, 020 (dashboard part); UC-01 to UC-04 | 3.1 to 3.5, 5.4.1 to 5.4.4, 5.5 (login, admin panel), 5.3, 5.4 (User, Patient, Doctor, Admin) | F1 to F7 |
| 2 | Appointment Management | 7th | SFR-012; UC-06 | 3.7, 5.4.6, 5.5 (appointment handling), 5.4 (Appointment) | F11, F12, F13 |
| 3 | AI-Based Cognitive Screening / Expert System | 7th | SFR-004, 005; UC-05 | 3.6, 5.4.5, 5.5 (cognitive screening), 5.4 (Questionnaire, ScreeningQuestion, ScreeningEngine, CognitiveScreening) | F8 |
| 4 | MRI Upload and Validation | 7th | SFR-006, 008; UC-07 | 3.8, 5.4.7, 5.5 (MRI acquisition), 5.4 (MRIScan) | F9, F10 |
| 5 | MRI Preprocessing | 8th | SFR-007; UC-08 (Preprocess MRI Scan) | 3.9, 5.4.8, 5.5 (MRI analysis), 5.4 (MRIPreprocessor) | – |
| 6 | Alzheimer's Disease Classification | 8th | SFR-009; UC-08 (Classify MRI Scan) | 3.9, 5.4.8, 5.4 (ClassificationModel, Prediction) | – |
| 7 | Prediction and Confidence | 8th | SFR-010; UC-08 | 3.9, 5.4.8, 5.5 (confidence score assigned) | – |
| 8 | Explainable AI | 8th | SFR-011; UC-08 (View Explainability Map) | 3.9, 5.4.8, 5.5 (explainability and review), 5.4 (ExplainabilityMap) | – |
| 9 | Doctor Consultation | 8th | SFR-013; UC-09 | 3.10, 5.4.9, 5.5 (doctor case review), 5.4 (Consultation) | – |
| 10 | Medical Report and Feedback | 8th | SFR-014, 015, 016, 019; UC-10, UC-11 | 3.11, 3.12, 5.4.10, 5.4.11, 5.5 (medical reporting, viewing feedback), 5.4 (MedicalReport, Feedback) | – |
| 11 | Database and Cloud Storage | 7th and 8th | SFR-022 (7th), SFR-021 and UC-12 (8th), 4.2, 4.3 | 5.2, 5.4, 5.4.12 | F0 (and storage in every feature) |

## What each Phase 1 module includes

**Module 1, User Authentication and Profile.** Patient and doctor registration with email verification, login and logout for all three roles (separate admin console login), role routing, sessions and timeout, password reset and change, profiles, doctor verification by the admin, user account management (view, block, activate), the three role dashboards and their navigation.

**Module 2, Appointment Management.** Find a doctor (public and signed in), doctor profile, booking on fixed clinic hours, slot-taken handling, the patient's appointment list, detail, cancel and reschedule, the doctor's requests (confirm), calendar, list and detail, and "my patients" (patients who booked with the doctor), which doctors need to upload scans for a patient.

**Module 3, AI-Based Cognitive Screening / Expert System.** The fixed questionnaire, answering one question at a time, review, submission, the rule-based ScreeningEngine (score, risk level, MRI recommendation), the result, deferred evaluation, history and detail. The LLM explanation is added in the 8th semester; the rules alone decide score and risk.

**Module 4, MRI Upload and Validation.** Upload by patients and by verified doctors for their patients, gated on a flagged screening, file validation, storage in the private bucket, the scan list and the scan viewer.

**Module 11, Database and Cloud Storage (Phase 1 part).** The Supabase PostgreSQL schema for the Phase 1 ERD entities, migrations, seed data, Supabase Auth, the private Storage bucket for MRI files, and secure storage rules (backend-only data access, ownership checks, HTTPS). The 8th semester adds the AI entities and assessment history (SFR-021, UC-12).

## Supporting work in Phase 1 (not a module)

Chosen on 4 Dec 2026 because modules 1 to 4 cannot run without them:

- **Public website** (F14): landing page, How it works, Stages, About, FAQ, For doctors, Contact, Disclaimer, Privacy, Terms and the cookie banner. The landing page links to all of them, registration needs the legal pages, and SRDS 3.3.1 (figs 3.15 to 3.18) shows the landing page, For doctors, Find a doctor and the cookie banner.
- **Global states** (F15): error pages, offline and timeout, loaders and skeletons, empty states, dialogs, toasts, mobile navigation.

## Moved to the 8th semester (were in the old Phase 1)

- **Feedback** (UC-11, SFR-019): part of module 10.
- **Admin statistics, activity log and settings** (ADM-17, ADM-18, ADM-20): admin extras of module 1, not needed by modules 2 to 4.
