# ADDUDL Phase 1 plan (7th semester)

Phase 1 builds **modules 1, 2, 3, 4 and the Phase 1 part of module 11** (`docs/MODULES.md`): accounts and roles, appointments, the rule-based cognitive screening and MRI upload with validation, on a Supabase database and private storage. It also builds the public website and the global states, which those modules need. There is **no AI** in Phase 1. Sign up and login are the foundation. Everything must run end to end with the final sage UI before the 7th-semester evaluation.

**How to use this plan.** Work feature by feature in the build order below. Before a feature, read its section, its boards (`docs/SCREENS.md`), its SRDS diagrams (`docs/reference/diagrams/README.md`) and any open decision it depends on (`docs/DECISIONS.md`). A feature is **Done** only when every acceptance criterion is ticked and Claude Code has checked everything in its **Claude Code verifies** line.

**How Claude Code verifies.** For every feature it opens each screen and flow with Playwright, takes screenshots and compares them with the PNGs in `docs/design/screens/png/` (layout, text, spacing, states). It also calls the backend endpoints, including the access-denied cases. It fixes and rechecks anything that fails or does not match, then reports honestly. The user does not test in the browser. All testing files stay in a temporary folder outside the repository and are never committed (`docs/CONVENTIONS.md`).

## Scope

| Module | In Phase 1 | SRDS reference | Features |
| --- | --- | --- | --- |
| 11 | Project setup, database schema, Supabase Auth and private Storage, secure storage | SFR-022, 3.3.4, 4.3 | F0 |
| 1 | Login, logout, role routing, admin console login, sessions | UC-01, SFR-002 | F1 |
| 1 | Register (patient, doctor), email verification | UC-02, SFR-001 | F2 |
| 1 | Password reset and change password | UC-01, UC-03, SFR-003 | F3 |
| 1 | Profiles | UC-03, SFR-003 | F4 |
| 1 | Doctor verification (verify, reject, history) | UC-04, SFR-017 | F5 |
| 1 | User account management (view, block, activate) | UC-04, SFR-018 | F6 |
| 1 | Patient, doctor and admin dashboards and navigation | 2.4, 3.3.1, SFR-020 (users and verifications) | F7 |
| 3 | Cognitive screening, rule-based evaluation, history | UC-05, SFR-004, SFR-005 | F8 |
| 4 | MRI upload and validation, gated on a flagged screening | UC-07, SFR-006, `docs/DATASET.md` | F9 |
| 4 | MRI scan list and viewer | UC-07, SFR-008 | F10 |
| 2 | Find a doctor and book (fixed clinic hours) | UC-06, SFR-012 | F11 |
| 2 | Appointments: list, detail, cancel, reschedule; doctor confirms | UC-06, SFR-012 | F12 |
| 2 | Doctor: my patients | 2.4, SFR-022 | F13 |
| Site | Public website and cookie banner | 3.3.1 (figs 3.15 to 3.18) | F14 |
| All | Error, empty and loading states, dialogs, toasts, mobile navigation | 4.2, 3.3.1 (figs 3.21 to 3.24) | F15 |
| All | Hardening, demo data, deployment dry run | 4.1 to 4.3 | F16 |

Not in Phase 1: see `CLAUDE.md` section 8.

## Data model

Use the ERD (figure 5.4) with snake_case names, **strictly**: only the ERD's entities and attributes, plus foreign keys for the ERD's relationships. No implementation columns, no extra tables. Where a board shows data the ERD does not have, leave that part of the screen out (`docs/SCREENS.md` notes say which).

Phase 1 creates these tables. `feedback` (module 10) and the AI entities (MRIPreprocessor, ClassificationModel, Prediction, ExplainabilityMap, Consultation, MedicalReport) get their own migrations in the 8th semester.

| Table | Columns | Notes |
| --- | --- | --- |
| `app_user` | user_id, full_name, email (unique), role, account_status, created_at | User. `user_id` is the Supabase Auth user id (UUID). `role` = `PATIENT`, `DOCTOR` or `ADMIN`. `account_status` = `ACTIVE`, `PENDING`, `REJECTED` or `BLOCKED`. The ERD's `passwordHash` is held by Supabase Auth (`auth.users`), never copied here. |
| `patient` | patient_id, user_id, age, gender, contact_no, medical_history | Patient is-a User. Field mapping from the boards: D3. |
| `doctor` | doctor_id, user_id, specialization, license_no, is_verified, verified_by | Doctor is-a User. `license_no` is the PMDC number in the boards. `verified_by` (admin_id) is the ERD's "Admin VERIFIES Doctor". |
| `admin` | admin_id, user_id, access_level | Admin is-a User. The first admin is seeded from `.env`. |
| `questionnaire` | questionnaire_id, title, version, total_questions | Fixed questionnaire, seeded (content: D1). |
| `screening_question` | question_id, questionnaire_id, engine_id, domain, question_text, options, weight | CONTAINS, SCORES. `options` as JSON. Seeded. |
| `screening_engine` | engine_id, rule_set_version, threshold_score | One row for the rule set in use (D1). |
| `cognitive_screening` | screening_id, patient_id, questionnaire_id, engine_id, responses, total_score, risk_level, mri_recommended, screened_at | TAKES, BASED ON, EVALUATES. `responses` as JSON. `total_score`, `risk_level` and `mri_recommended` stay empty while evaluation is deferred (UC-05 exception). |
| `mri_scan` | scan_id, patient_id, uploaded_by, file_path, file_format, file_size, scan_status, uploaded_at | UPLOADS. `uploaded_by` = the user who uploaded (patient or doctor). `scan_status` = `UPLOADED` in Phase 1; the 8th adds the analysis states. Rejected uploads are not stored (state machine 5.5). |
| `appointment` | appointment_id, patient_id, doctor_id, appointment_date, time_slot, reason, status | BOOKS, MANAGES. `status` = `PENDING`, `CONFIRMED` or `CANCELLED` (state machine 5.5; no other states). The boards' "Requested" label shows `PENDING`. |

IDs: the ERD's IDs are strings. Display format: D13.

What Supabase Auth gives without extra tables (and may be shown): email verified (`email_confirmed_at`), last login (`last_sign_in_at`, the boards' "Last active" and "Last login"). Files go to a **private** Supabase Storage bucket; `file_path` stores the object path, and images are only served through the backend after an ownership check.

## API

REST over HTTPS, JSON. The frontend uses the Supabase JS client **only** for sign up, sign in, sign out, email verification and password reset. Every data read and write goes through FastAPI, which verifies the Supabase access token, loads `app_user`, and checks role, account status and ownership on every request (SRDS 3.3.4.2.1).

| Area | Endpoints | Who |
| --- | --- | --- |
| Health | `GET /health` | Public |
| Register | `POST /auth/register/patient`, `POST /auth/register/doctor` (Supabase Auth user, `app_user` and the patient or doctor row in one step; decided 5 Dec 2026) | Public |
| Me | `GET /me` (account and the role's profile), `PATCH /me` (patient and doctor; ERD fields of the role only), `POST /me/password` (patient and doctor; checks the current password; decided 5 Dec 2026) | Signed in |
| Screening | `GET /screening/questionnaire`, `POST /screenings` (submit responses), `GET /screenings`, `GET /screenings/{id}` | Patient (own) |
| MRI scans | `POST /patients/{patient_id}/scans` (multipart; gated), `GET /scans`, `GET /patients/{patient_id}/scans`, `GET /scans/{id}`, `GET /scans/{id}/image` | Patient (own) or doctor (their patients) |
| Doctors | `GET /doctors?search=&specialization=&sort=` (verified and active only), `GET /doctors/{id}`, `GET /doctors/{id}/slots?from=&to=` | Public and signed in |
| Appointments | `POST /appointments`, `GET /appointments?status=`, `GET /appointments/{id}`, `POST /appointments/{id}/confirm` (doctor), `POST /appointments/{id}/cancel` (patient), `POST /appointments/{id}/reschedule` (patient, D5) | Owner patient or doctor |
| Doctor patients | `GET /doctor/patients?search=`, `GET /doctor/patients/{patient_id}` | Verified doctor (D11) |
| Admin | `GET /admin/dashboard`, `GET /admin/verifications?status=`, `GET /admin/doctors/{id}`, `POST /admin/doctors/{id}/verify`, `POST /admin/doctors/{id}/reject`, `GET /admin/users?role=&status=&search=&page=`, `GET /admin/users/{id}`, `POST /admin/users/{id}/block`, `POST /admin/users/{id}/activate` | Admin |

## Build order

| Step | Features | Module | Suggested owner (D14) |
| --- | --- | --- | --- |
| 1 | F0 setup, database and storage | 11 | Both |
| 2 | F1, F2, F3, F4 accounts | 1 | Yahya |
| 3 | F5, F6 admin accounts | 1 | Ayan |
| 4 | F7 dashboards and navigation | 1 | Yahya |
| 5 | F8 screening | 3 | Yahya |
| 6 | F9, F10 MRI upload and scans | 4 | Ayan |
| 7 | F11, F12, F13 doctors and appointments | 2 | Ayan |
| 8 | F14 public website, F15 global states | Site, All | Both |
| 9 | F16 hardening and demo | All | Both |

---

## F0 Project setup, database and storage (module 11)
Needs: Supabase project URL, anon key, service role key and database connection string in `.env`; D13 (decided 5 Dec 2026).
- [x] Repository layout from `docs/CONVENTIONS.md`; `README.md` with install and run commands.
- [x] Supabase connected (database, Auth, private Storage bucket `mri-scans`); `.env.example` for backend and frontend; settings loaded from `.env`.
- [x] Alembic set up; first migration creates the Phase 1 tables above.
- [x] Seed: the first admin (details from `.env`), the fixed questionnaire, its questions and the screening engine row (D1 content when F8 starts; placeholders marked clearly until then).
- [x] Plain CSS set up: `tokens.css` and the screen styles in `frontend/src/styles/`, Plus Jakarta Sans loaded, logo and favicon in place, base app shell renders.
- [x] FastAPI verifies Supabase access tokens (JWT, with the project JWKS keys) and returns 401 without one; CORS limited to the frontend origin.
- [x] No test files, test scripts, test dependencies or test runner setup.

**Claude Code verifies:** follows `README.md` in a clean copy outside the repository; calls `GET /health` and a protected route without a token (401); checks the tables, the seeded admin and the seeded questionnaire in Supabase, and that the bucket is private; opens the login page with Playwright and compares it with `auth-Login.png`.

## F1 Login, logout, sessions, role routing (module 1)
UC-01, SFR-002, sequence 5.4.1, state machine 5.5. Boards: `auth-Login`, `auth-LoginInvalid`, `auth-LoginPending`, `auth-LoginRejected`, `auth-LoginBlocked`, `auth-LoginLocked`, `auth-AdminLogin`, `auth-LoggedOut`, `auth-SessionExpired`, `err-SessionWarning`, `err-401`, `err-403`.
- [x] Login with email and password, "Remember me", one neutral error for wrong credentials (AUTH-02). The board has no role selector: the backend identifies the role (UC-01 step 4).
- [x] Admin console login (AUTH-07) is separate; only `ADMIN` accounts get in through it, and patients and doctors get in only through the main login.
- [x] `PENDING` doctors see AUTH-03, `REJECTED` doctors AUTH-04, `BLOCKED` users AUTH-05 (generic text: no reason or date is stored). Unverified emails are refused with the verify-email message.
- [x] Supabase rate-limiting shows AUTH-06.
- [x] Patients land on PAT-01 (or PAT-02 when new), doctors on DOC-01, admins on ADM-01 (built in F7; ticked by Ayan, 6 Dec 2026).
- [x] Signed-out users who open a protected URL go to login, then to their dashboard (the URL is not remembered, decided 5 Dec 2026); a user opening another role's URL sees ERR-02 and the API returns 403.
- [x] Logout asks first (CMP: Log out), ends the Supabase session and opens the login page behind the loading screen (AUTH-22 removed, decided 5 Dec 2026). After 28 idle minutes ERR-19 warns; after 30 the session ends with AUTH-23.
- [x] A blocked user's current session stops working on their next request (backend checks `account_status` every time).

**Claude Code verifies:**
- **API:** each account status, missing and expired tokens (401), another role's routes (403), a blocked user's token rejected.
- **Playwright:** logs in as each role and lands on the right dashboard; wrong password; pending, rejected and blocked accounts; admin console login with a patient account; protected URL goes to login, and login then opens the dashboard (the page is not remembered, decided 5 Dec 2026); another role's URL (ERR-02); idle warning and timeout; logout dialog; compares every screen and state with its PNG.

## F2 Registration and email verification (module 1)
UC-02, SFR-001, sequence 5.4.2. Boards: `auth-RegisterRole`, `auth-RegisterPatient`, `auth-RegisterPatient2`, `auth-RegisterDoctor`, `auth-RegisterDoctor2`, `auth-RegisterErrors`, `auth-RegisterDuplicate`, `auth-RegisterSuccess`, `auth-DoctorSubmitted`, `auth-VerifyEmail`, `auth-EmailVerified`, `auth-LinkExpired`, `ntf-EmailBase`, `ntf-EmailsPatient`; onboarding boards only if D16 says so. Depends on: D3, D15, D16 (all decided 5 Dec 2026).
- [x] Choose account type (AUTH-08), then two steps for patients and doctors with only the ERD's fields (D3).
- [x] Password rules (8 to 72 characters, upper and lower case, a number, a symbol, not the email; decided 5 Dec 2026); missing-field and format errors (AUTH-11); an existing email shows AUTH-12.
- [x] Supabase sends the verification email in the NTF-28 layout; AUTH-15, AUTH-16a, AUTH-16b.
- [x] Patients become `ACTIVE`; doctors are `PENDING` with `is_verified = false` and appear in ADM-03 (AUTH-13, AUTH-14). The ADM-03 listing is built in F5 (ticked by Ayan, 6 Dec 2026).
- [x] First login goes where D16 decides (D16: no onboarding, straight to the dashboard).

**Claude Code verifies:**
- **API:** profile creation for each role, missing fields, duplicate email, a second profile for the same user refused.
- **Playwright:** registers a patient and a doctor; checks the errors and the duplicate email; follows the verification link (from a temporary inbox stand-in outside the repository); logs in; compares each screen with its PNG, leaving out the fields D3 drops.

## F3 Password reset and change password (module 1)
UC-01 (reset), UC-03, SFR-003, sequences 5.4.1 and 5.4.3. Boards: `auth-Forgot`, `auth-ResetSent`, `auth-Reset`, `auth-ResetDone`, `auth-ResetInvalid`, `pat-Password`, `doc-Password`, `ntf-Toasts` ("Changes saved"). Changing the password keeps the user logged in (decided 5 Dec 2026).
- [x] Forgot password always shows the neutral AUTH-18 message.
- [x] The Supabase reset link opens AUTH-19; expired or used links show AUTH-21; success shows AUTH-20.
- [x] Change password checks the current password and the password rules.

**Claude Code verifies:**
- **API/Auth:** unknown email (same response), expired and reused links, wrong current password.
- **Playwright:** requests a reset, sets a new password and logs in with it; opens the link again (AUTH-21); changes the password from each role's settings; compares each screen with its PNG.

## F4 Profiles (module 1)
UC-03, SFR-003, sequence 5.4.3. Boards: `pat-Profile`, `pat-ProfileEdit`, `doc-Profile`, `doc-ProfileEdit`, `adm-Profile`.
- [x] Show and edit only ERD fields: full name (all); age, gender, contact number and medical history (patient, D3; medical history decided 5 Dec 2026); specialization (doctor). Email cannot be changed.
- [x] Doctors cannot change their PMDC (licence) number themselves; it is shown read-only.
- [x] Settings tabs: Profile and Password only (Notifications and Privacy are not built).
- [x] Validation errors in the ERR-14 pattern.

**Claude Code verifies:**
- **API:** each role can edit only its own allowed fields; email, role, status and licence number cannot be changed through `PATCH /me`; 401 when signed out.
- **Playwright:** edits a profile per role; checks a validation error; compares each screen with its PNG, leaving out the fields the ERD does not have.

## F5 Doctor verification (module 1)
UC-04, SFR-017, sequence 5.4.4. Boards: `adm-Verifications`, `adm-VerificationsEmpty`, `adm-Application`, `adm-VerifyHistory`, `doc-Pending`, `cmp-Dialogs1` (Approve doctor), `cmp-Dialogs2` (Reject application).
- [x] Pending, Approved and Rejected tabs; application detail with the ERD fields and the registration date (`created_at`).
- [x] Approve: `is_verified = true`, `account_status = ACTIVE`, `verified_by` = this admin. Reject: `account_status = REJECTED`, `verified_by` = this admin (decided 5 Dec 2026; no reason stored; the dialog's reason field is left out).
- [x] A pending doctor who logs in sees only DOC-02.
- [x] Verification history: doctor, decision and "by" (from `verified_by`); no date column.

**Claude Code verifies:**
- **API:** verify and reject, a non-admin gets 403, verifying an already-decided doctor is refused.
- **Playwright:** registers a doctor, approves them and logs in as them (DOC-01); registers another, rejects them and checks AUTH-04; checks the empty state and history; compares each screen with its PNG.

## F6 User account management (module 1)
UC-04, SFR-018, sequence 5.4.4. Boards: `adm-Users`, `adm-UsersNoResults`, `adm-PatientUser`, `adm-DoctorUser`, `adm-UpdateStatus`, `adm-StatusFailed`, `cmp-Dialogs1` (Block user).
- [x] Users list with search, status filter and paging (20 per page); patients and doctors in separate tabs instead of a role filter (decided 5 Dec 2026); "Last active" from Supabase.
- [x] Patient and doctor detail with the ERD profile fields and the account card (status, joined, last login). Clinical records are not shown to admins.
- [x] Block and activate (ADM-12 with Active and Blocked only). Blocking ends the user's sessions (Supabase admin API) and the backend refuses their next request. No reason, deactivation or email.
- [x] A failed update shows ADM-13 and keeps the previous status. Admins cannot block themselves (admins are not in the list; their id gives 404).

**Claude Code verifies:**
- **API:** block and activate, a blocked user's token refused, self-block refused, non-admin 403, filters and search.
- **Playwright:** blocks a patient who is logged in elsewhere (their next action sends them to login, AUTH-05); activates them; forces a failed update (ADM-13); compares each screen with its PNG.

## F7 Dashboards and navigation (module 1)
Section 2.4, SFR-020. Boards: `pat-Dashboard`, `pat-DashboardNew`, `pat-Navigation`, `doc-Dashboard`, `doc-Navigation`, `adm-Dashboard`, `adm-Navigation`, `cmp-MobileNav`.
- [x] Sidebars per role with only the Phase 1 items (`docs/SCREENS.md` notes on the navigation boards); 8th-semester and not-built items hidden.
- [x] Patient dashboard: step bar (screening and MRI upload done or pending; later steps not started), Screening score and Next visit tiles, Upcoming list, recent activity from screenings, uploads and appointments. AI tiles wait for the 8th.
- [x] Doctor dashboard: Today's appointments and Patients tiles, Today list. Review queue and report figures wait for the 8th.
- [x] Admin dashboard: Users, Doctors and Pending verifications tiles, scans uploaded per month, pending verifications list.
- [x] All numbers come from the API and match the database.
- [x] Phone layout (`cmp-MobileNav`, CMP-22) for every role below 768 px: top bar with the menu button, bottom bar, full-screen menu with close and log out; the dashboards laid out for a phone (decided 6 Dec 2026). The other pages follow in F15.

**Claude Code verifies:**
- **API:** counts for each role match the database; a role never receives another role's data.
- **Playwright:** each dashboard with data and empty (PAT-02); compares with the PNGs, allowing for the hidden 8th-semester parts.

## F8 Cognitive screening (module 3)
UC-05, SFR-004, SFR-005, sequence 5.4.5, state machine 5.5. Boards: `pat-ScreeningIntro`, `pat-Question`, `pat-QuestionIncomplete`, `pat-ScreeningReview`, `pat-ScreeningEvaluating`, `pat-ScreeningResult`, `pat-ScreeningDeferred`, `pat-ScreeningHistory`, `pat-ScreeningDetail`, `err-ScreeningService`. Depends on: D1.
- [x] The fixed questionnaire is read from the database (Questionnaire, ScreeningQuestion), one question at a time with progress, Back and Next, then a review table with Edit (answers kept in the browser until submit; nothing extra stored).
- [x] Submitting checks every question is answered (PAT-06, `validateResponses`).
- [x] The rule-based ScreeningEngine computes the total score, the risk level and `mri_recommended` (`determineRiskLevel`, `recommendMRI`) and saves the CognitiveScreening (`saveResult`). No LLM in Phase 1.
- [x] Result (PAT-09) with score, risk level, MRI recommended and question count; "Upload MRI" shown only when an MRI is recommended. If evaluation fails, responses are stored and PAT-10 / ERR-07 are shown (UC-05 exception).
- [x] History (PAT-11) and read-only detail (PAT-12).

**Claude Code verifies:**
- **API:** incomplete responses refused; the score and risk for known answer sets match D1 exactly; a patient cannot read another patient's screenings (403); doctors and admins cannot submit.
- **Playwright:** takes the screening twice (one low, one high result), submits with a missing answer, edits from the review; checks the result, history and detail; compares each screen with its PNG.

## F9 MRI upload and validation, gated (module 4)
UC-07, SFR-006, sequence 5.4.7, state machine 5.5, `docs/DATASET.md`. Boards: `pat-Upload`, `pat-Uploading`, `pat-Validating`, `pat-UploadInvalid`, `pat-UploadTooLarge`, `pat-UploadSuccess`, `doc-UploadScan`, `cmp-Dialogs3`. Depends on: D2, D10, D11.
- [x] **Gate:** an upload is allowed only for a patient whose latest CognitiveScreening has `mri_recommended = true`, when `MRI_UPLOAD_REQUIRES_FLAGGED_SCREENING=true`. Enforced in the backend (403 with a clear code) and explained in the UI (D10).
- [x] Patients upload for themselves; verified doctors upload for their patients (D11), with the patient shown as in DOC-20.
- [x] Drop zone and picker show the accepted formats and limit (D2); the data consent dialog (CMP-14) as decided in D10.
- [x] Progress with Cancel, then the validation steps (`validateScan`): file format (extension and real type agree), image readable (decodes fully), brain MRI check (as decided in D2), size. Rejections name the problem (PAT-18, PAT-19) and keep nothing.
- [x] Valid files go to the private bucket with a random object name; an MRIScan row is saved with `scan_status = UPLOADED`, `uploaded_by` set; PAT-20 without "Run analysis".

**Claude Code verifies** (with test images generated in a temporary folder outside the repository, deleted afterwards and never committed):
- **API:** a valid upload; each rejection rule; the gate (no screening, latest screening not flagged, flagged); the gate off via the setting; a doctor uploading for a non-patient (403); signed out (401); a failed upload keeps nothing in the bucket or the table.
- **Playwright:** the patient flow with a valid file and each rejection; the gate message; the doctor flow; compares each screen and state with its PNG.

## F10 MRI scan list and viewer (module 4)
UC-07, SFR-008, sequence 5.4.7. Boards: `pat-Scans`, `pat-ScansEmpty`, `pat-ScanViewer`, `doc-Scans`, `doc-ScanViewer`, `cmp-Lightbox`.
- [x] Patient list (own scans) and doctor list (on the patient's profile, their patients' scans): scan ID, date, size, status. Status is "Uploaded" in Phase 1.
- [x] Viewer on the dark scan window with zoom and full screen (lightbox); details panel (ID, uploaded, format, size); Download of the file to its owner and their doctors.
- [x] "Analyse", "Run analysis", the heatmap toggle, the Analysed status and the slice control (3D only, D2) are not built in Phase 1.
- [x] Images are streamed only to the owner patient and their doctors (D11); a load failure shows a retry.

**Claude Code verifies:**
- **API:** owner and their doctor can open the image; another patient or doctor gets 403; signed out 401.
- **Playwright:** opens the list and viewer for both roles; zoom and full screen; empty state; compares with the PNGs, except the image itself.

## F11 Find a doctor and booking (module 2)
UC-06, SFR-012, sequence 5.4.6, state machine 5.5. Boards: `pub-FindDoctor`, `pat-FindDoctor`, `pat-DoctorProfile`, `pat-Book`, `pat-BookSlotTaken`, `pat-BookConfirmed`. Depends on: D4.
- [x] Lists verified, active doctors only, searchable by name and filterable by specialization ("Available" when they have a free slot in the booking window).
- [x] Doctor profile with the ERD fields and the next free slots.
- [x] Slots come from the fixed clinic hours (D4); a slot is free when no `PENDING` or `CONFIRMED` appointment of that doctor uses it (`checkAvailability`).
- [x] Booking (`bookAppointment` → `book`) saves `PENDING` with the reason; if the slot was taken meanwhile, PAT-35; success PAT-36 (no "Add to calendar").
- [x] A patient cannot double-book the same slot; past slots and slots outside the booking window are not offered.

**Claude Code verifies:**
- **API:** slot generation matches D4; booking a taken slot refused; booking an unverified or blocked doctor refused; doctors and admins cannot book.
- **Playwright:** finds a doctor, opens the profile, books; two sessions race for one slot (PAT-35); compares with the PNGs.

## F12 Appointments (module 2)
UC-06, SFR-012, sequence 5.4.6, state machine 5.5. Boards: `pat-Appointments`, `pat-AppointmentsEmpty`, `pat-Appointment`, `pat-Reschedule`, `doc-Requests`, `doc-RequestsEmpty`, `doc-Calendar`, `doc-Appointments`, `doc-Appointment`, `cmp-Dialogs1` (Cancel appointment). Depends on: D5.
- [x] Patient: Upcoming, Past and Cancelled tabs ("Requested" = `PENDING`); detail; cancel (no reason stored); reschedule as decided in D5. *(The list with its tabs was built with F11, 6 Dec 2026.)*
- [x] Doctor: requests with "Accept" (confirm); calendar (week); list with Requests, Upcoming and Past tabs; detail.
- [x] Only these transitions: `PENDING → CONFIRMED` (doctor), `PENDING → CANCELLED` and `CONFIRMED → CANCELLED` (patient). No decline, complete or doctor cancel.
- [x] "Past" is derived from the date; "Linked" on the detail page shows the patient's latest screening and scans, read from their tables.

**Claude Code verifies:**
- **API:** each allowed transition and each refused one; a doctor confirming another doctor's appointment (403); a patient cancelling someone else's (403).
- **Playwright:** books, confirms as the doctor, reschedules, cancels; checks lists, calendar and empty states; compares with the PNGs.

## F13 Doctor: my patients (module 2)
Section 2.4. Boards: `doc-Patients`, `doc-PatientsEmpty`, `doc-Patient`. Depends on: D11.
- [x] My patients = patients with an appointment with this doctor (D11); search and paging; name, ID, age, last visit.
- [x] Patient profile: header, Screening, Scans and Visits tiles, Overview tab (recent activity, contact) and Scans tab with "Upload scan" (F9). Results, History, Reports and "Open case" wait for the 8th.

**Claude Code verifies:**
- **API:** a doctor cannot open a patient who is not theirs (403).
- **Playwright:** list, search, profile tabs, empty state; compares with the PNGs, allowing for the hidden 8th-semester parts.

## F14 Public website
Section 3.3.1 (figs 3.15 to 3.18). Boards: `Main`, `pub-HowItWorks`, `pub-Stages`, `pub-About`, `pub-ForDoctors`, `pub-Faq`, `pub-Contact`, `pub-ContactSent`, `pub-Disclaimer`, `pub-Privacy`, `pub-Terms`, `pub-Cookies`. Depends on: D9, D17.
- [x] All pages as designed, with working navigation to login, register and Find a doctor.
- [x] Cookie banner: the choice is kept in the browser only.
- [ ] Contact form behaves as decided in D9 (nothing is stored). Legal text as decided in D17. (D9 done; the D17 text in docs/LEGAL-TEXT.md is built in and waits for team approval.)

**Claude Code verifies:** opens every page at desktop and phone width with Playwright, follows every link, compares with the PNGs.

## F15 Global states, dialogs, toasts
Section 4.2. Boards: `err-404`, `err-403`, `err-401`, `err-500`, `err-503`, `err-Offline`, `err-Timeout`, `err-NotFound`, `err-Browser`, `err-FormValidation`, `load-App`, `load-Dashboard`, `load-Table`, `load-Detail`, `load-Inline`, `load-TopBar`, `empty-Pattern`, `empty-SearchNoResults`, `cmp-Dialogs1`, `cmp-Dialogs2`, `cmp-Menus`, `cmp-ListControls`, `cmp-Badges`, `cmp-MobileNav`, `ntf-Toasts`.
- [x] Error pages, offline banner, timeouts and "record not found" as designed.
- [x] Page loader, top-bar loader and skeletons; unsaved-changes dialog on every form; toasts (except "New notification"; "Session expires" left to the ERR-19 dialog, to confirm in docs/DECISIONS.md).
- [x] Mobile navigation and every Phase 1 screen usable at phone width. (Done on 6 Dec 2026 for every screen built up to F7: auth, settings, verifications, users, dashboards; later features add their own phone layout.)

**Claude Code verifies** with Playwright: a wrong URL, another role's URL, the network off and on, slow loading, a failed save, a server error, phone width; compares each with its PNG; checks the matching API errors return the right status and message.

## F16 Hardening, demo data, deployment dry run
Sections 4.1 to 4.3.
- [ ] HTTPS in the deployed setup; secure headers; CORS limited to the frontend origin; the Storage bucket is private. *(8 Dec 2026: bucket private and CORS limited to `FRONTEND_ORIGIN`, checked; HTTPS and headers wait for deployment, which is skipped for now.)*
- [x] Demo seed: one admin, three doctors (one pending, one rejected, one verified), patients with low and high screenings, scans, appointments in each status. MRI images are uploaded through the app and never committed.
- [x] Claude Code has verified every feature again, F0 to F15; no file over about 250 lines.
- [x] No test files, fixtures, test scripts, test dependencies, screenshots or test images in the repository.
- [x] A written demo script for the evaluation, one step per module: admin verifies a doctor (1) → patient registers and screens, MRI recommended (1, 3) → patient uploads an MRI (4) → patient books (2) → doctor confirms and opens the patient's scans (2, 4) → data is in Supabase and the bucket is private (11).
- [ ] Deployment target agreed with the user (ask; likely Vercel for the frontend and Render for the backend) and a dry run done.

**Claude Code verifies:** repeats the checks for F0 to F15; runs the demo script end to end on the deployed build with Playwright; checks HTTPS, headers, CORS and the private bucket; confirms nothing related to testing is in the repository.

---

## 8th semester (not in this plan)

For orientation only; nothing here is built in Phase 1: module 5 MRI preprocessing (2D), module 6 classification, module 7 prediction and confidence, module 8 Grad-CAM explainability maps, the LLM explanation for screening results (module 3 add-on), module 9 doctor case review and clinical remarks (UC-09), module 10 LLM-drafted medical reports with PDF download (UC-10) and feedback (UC-11), module 11 assessment history (UC-12), the admin statistics, activity log and settings, and the dataset decision in `docs/DATASET.md` (classes in `shared/classes.json`, AD display D12).
