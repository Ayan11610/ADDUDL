# Screen index (Natural Sage)

Every board from the design canvas "ADDS · All screens · Natural Sage" (196), with the sage brain logo. Each is in `docs/design/screens/` as `png/<file>.png` (what it must look like), `html/<file>.html` (static markup, copy, classes and SVG icons) and `source/<file>.dc.html` (canvas file).

- **Module**: the project module the board belongs to (`docs/MODULES.md`). `Site` = public website, `All` = shared by every module.
- **Phase**: `7th` = built in Phase 1 (feature in `PHASE-1-PLAN.md`); `8th` = built in Phase 2; `Not built` = dropped by a team decision (reason in the note); `Ask` = depends on an open decision; `All` = reference for every feature.
- **Notes** say which parts of a board are left out: data the ERD does not store (strict ERD, `DECISIONS.md`), 8th-semester parts, and dropped features. Build the rest of the board exactly as drawn and leave those parts out cleanly. Never invent a replacement look; if a needed state has no design, ask.
- "not in the ERD, left out" means the board shows a field or column the ERD has no attribute for. Remove that field, column or filter; keep the layout of the rest.
- Sample data in the boards (names, IDs, numbers, dates) is placeholder content. Fill it from the API.
- The dashed "MRI image" box only marks where an uploaded scan appears. Never add a sample MRI image to the frontend.
- The codes (AUTH-01, PAT-04 ...) are the team's screen inventory codes. ERR-16g and ERR-16h are new boards in the sage canvas (processing loader, page transition loader).

## Logo

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `Brand` | Logo | – | All | – | Logo sheet |

## Public website

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `Main` | PUB-01 · Landing page | Site | 7th | F14 | Stage figures on the preview card are sample content; keep the card as drawn (static marketing copy) |
| `pub-About` | PUB-02 · About ADDS | Site | 7th | F14 |  |
| `pub-Contact` | PUB-08 · Contact us | Site | 7th | F14 | Nothing stored (D9) |
| `pub-ContactSent` | PUB-09 · Contact form · success | Site | 7th | F14 | Nothing stored (D9) |
| `pub-Cookies` | PUB-13 · Cookie consent | Site | 7th | F14 | Choice kept in the browser only |
| `pub-Disclaimer` | PUB-10 · Medical disclaimer | Site | 7th | F14 | Clause text is placeholder in the board; the team supplies it (D17) |
| `pub-Faq` | PUB-07 · FAQ · help centre | Site | 7th | F14 |  |
| `pub-FindDoctor` | PUB-06 · Find a doctor (public) | M2 | 7th | F11 | Lists verified doctors. City filter and city in the card: not in the ERD, left out. "Available" = has a free slot in the booking window (D4) |
| `pub-ForDoctors` | PUB-05 · For doctors | Site | 7th | F14 | "Apply as doctor" goes to doctor registration |
| `pub-HowItWorks` | PUB-03 · How it works · pipeline | Site | 7th | F14 |  |
| `pub-Privacy` | PUB-11 · Privacy policy | Site | 7th | F14 | Clause text is placeholder in the board; the team supplies it (D17) |
| `pub-Stages` | PUB-04 · About Alzheimer's stages · storyline | Site | 7th | F14 |  |
| `pub-Terms` | PUB-12 · Terms of use | Site | 7th | F14 | Clause text is placeholder in the board; the team supplies it (D17) |

## Login & registration

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `auth-AdminLogin` | AUTH-07 · Admin login | M1 | 7th | F1 | Only ADMIN accounts get in here |
| `auth-DoctorSubmitted` | AUTH-14 · Doctor registration submitted | M1 | 7th | F2 |  |
| `auth-Login` | AUTH-01 · Login | M1 | 7th | F1 | No role selector: the system identifies the role (UC-01 step 4). "Remember me" = keep the session |
| `auth-LoginBlocked` | AUTH-05 · Login · account blocked | M1 | 7th | F1 | Generic message (no block reason or date stored) |
| `auth-LoginInvalid` | AUTH-02 · Login · invalid credentials | M1 | 7th | F1 |  |
| `auth-LoginLocked` | AUTH-06 · Login · too many attempts | M1 | 7th | F1 | Shown when Supabase rate-limits sign-in; use the wait time Supabase returns |
| `auth-LoginPending` | AUTH-03 · Login · doctor pending verification | M1 | 7th | F1 | Not used: pending doctors log in to DOC-02 instead (decided 5 Dec 2026) |
| `auth-LoginRejected` | AUTH-04 · Login · doctor rejected | M1 | 7th | F1 | Generic message (no rejection reason stored) |
| `auth-RegisterDoctor` | AUTH-10a · Doctor registration · account | M1 | 7th | F2 |  |
| `auth-RegisterDoctor2` | AUTH-10b · Doctor registration · professional details | M1 | 7th | F2 | PMDC number → license_no, Specialty → specialization; Hospital and Licence document not in the ERD, left out (D3) |
| `auth-RegisterDuplicate` | AUTH-12 · Registration · email already registered | M1 | 7th | F2 |  |
| `auth-RegisterErrors` | AUTH-11 · Registration · validation errors | M1 | 7th | F2 |  |
| `auth-RegisterPatient` | AUTH-09a · Patient registration · account | M1 | 7th | F2 |  |
| `auth-RegisterPatient2` | AUTH-09b · Patient registration · personal details | M1 | 7th | F2 | Date of birth → age, Phone → contact_no, Gender → gender; City not in the ERD, left out; medical_history has no field in the board (D3) |
| `auth-RegisterRole` | AUTH-08 · Register · account type | M1 | 7th | F2 |  |
| `auth-RegisterSuccess` | AUTH-13 · Patient registration success | M1 | 7th | F2 |  |

## Password, session & onboarding

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `auth-EmailVerified` | AUTH-16a · Email verified | M1 | 7th | F2 |  |
| `auth-Forgot` | AUTH-17 · Forgot password | M1 | 7th | F3 |  |
| `auth-LinkExpired` | AUTH-16b · Verification link expired | M1 | 7th | F2 |  |
| `auth-LoggedOut` | AUTH-22 · Logged out | M1 | 7th | F1 | Not built: removed 5 Dec 2026; logout goes through the loading screen to the login page |
| `auth-OnboardDoctor` | AUTH-25 · First-login onboarding · doctor | M1 | Ask | F2 | Clinic hours and slot length are fixed (D4); new case alerts are notifications (not built): D16 |
| `auth-OnboardPatient` | AUTH-24 · First-login onboarding · patient | M1 | Ask | F2 | Every field is outside the ERD (emergency contact, preferred doctor, reminders): D16 |
| `auth-Reset` | AUTH-19 · Reset password | M1 | 7th | F3 |  |
| `auth-ResetDone` | AUTH-20 · Password updated | M1 | 7th | F3 |  |
| `auth-ResetInvalid` | AUTH-21 · Reset link invalid or expired | M1 | 7th | F3 |  |
| `auth-ResetSent` | AUTH-18 · Reset link sent | M1 | 7th | F3 |  |
| `auth-SessionExpired` | AUTH-23 · Session expired | M1 | 7th | F1 |  |
| `auth-VerifyEmail` | AUTH-15 · Verification email sent | M1 | 7th | F2 |  |

## Patient · dashboard & screening

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `err-ScreeningService` | ERR-07 · Screening service unavailable | M3 | 7th | F8 | UC-05 exception: responses stored, evaluation deferred |
| `pat-Dashboard` | PAT-01 · Patient dashboard | M1 | 7th | F7 | Phase 1: step bar (screening, MRI upload done/pending; later steps not started), Screening score and Next visit tiles, Upcoming list, recent activity from screenings, uploads and appointments. Latest result and Confidence tiles and AI rows are 8th |
| `pat-DashboardNew` | PAT-02 · Dashboard · new user | M1 | 7th | F7 | Shown while the patient has no screening, scan or appointment (decided 5 Dec 2026) |
| `pat-Navigation` | PAT-03 · Navigation | M1 | 7th | F7 | Phase 1 items: Dashboard, Screening, MRI scans, Appointments, Settings. Hide Results, Reports, History, Feedback (8th) and the notifications panel (not built) |
| `pat-Question` | PAT-05 · Screening · question | M3 | 7th | F8 | Question count, answers and scoring: D1 |
| `pat-QuestionIncomplete` | PAT-06 · Screening · unanswered questions | M3 | 7th | F8 | Question count, answers and scoring: D1 |
| `pat-ScreeningDeferred` | PAT-10 · Screening · evaluation deferred | M3 | 7th | F8 | Question count, answers and scoring: D1 |
| `pat-ScreeningDetail` | PAT-12 · Screening detail (read-only) | M3 | 7th | F8 | "Duration" is not in the ERD, left out. "Download" is 8th (reports) |
| `pat-ScreeningEvaluating` | PAT-08 · Screening · evaluating | M3 | 7th | F8 | Question count, answers and scoring: D1 |
| `pat-ScreeningHistory` | PAT-11 · Screening history | M3 | 7th | F8 |  |
| `pat-ScreeningIntro` | PAT-04 · Screening · intro | M3 | 7th | F8 | Question count, answers and scoring: D1 |
| `pat-ScreeningResult` | PAT-09 · Screening · result | M3 | 7th | F8 | "Upload MRI" only when an MRI is recommended (upload gate) |
| `pat-ScreeningReview` | PAT-07 · Screening · review answers | M3 | 7th | F8 | Question count, answers and scoring: D1 |

## Patient · MRI scans & AI results

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `pat-AnalysisConfirm` | PAT-22 · Analysis · confirm | M6–M7 | 8th | – |  |
| `pat-AnalysisFailed` | PAT-27 · Analysis · failed or pending | M5–M7 | 8th | – |  |
| `pat-AnalysisRunning` | PAT-23 · Analysis · in progress | M6–M7 | 8th | – |  |
| `pat-ExplainLoading` | PAT-26 · Explainability · generating | M8 | 8th | – |  |
| `pat-Explainability` | PAT-25 · Explainability map viewer | M8 | 8th | – |  |
| `pat-Result` | PAT-24 · AI analysis result | M6–M7 | 8th | – |  |
| `pat-ResultReviewed` | PAT-29 · AI result · with doctor remarks | M6–M7 | 8th | – |  |
| `pat-Results` | PAT-28 · AI results list | M6–M7 | 8th | – |  |
| `pat-ScanViewer` | PAT-21 · MRI scan viewer | M4 | 7th | F10 | Details: ID, uploaded, format, size. "Slices" and the slice control only apply to 3D files (D2). "Run analysis" and the heatmap toggle are 8th. "Download" streams the owner's file |
| `pat-Scans` | PAT-13 · MRI scans list | M4 | 7th | F10 | Columns: scan ID, date (uploaded_at), size, status. "Type" not in the ERD, left out. "Analysed" status, Open of results and "Analyse" are 8th |
| `pat-ScansEmpty` | PAT-14 · MRI scans · empty | M4 | 7th | F10 |  |
| `pat-Upload` | PAT-15 · Upload MRI | M4 | 7th | F9 | Gated on a flagged screening; accepted formats and limit text from D2 |
| `pat-UploadInvalid` | PAT-18 · Upload · invalid file | M4 | 7th | F9 | Nothing is stored for a rejected file (state machine 5.5) |
| `pat-UploadSuccess` | PAT-20 · Upload · success | M4 | 7th | F9 | "Run analysis" is 8th |
| `pat-UploadTooLarge` | PAT-19 · Upload · file too large | M4 | 7th | F9 | Nothing is stored for a rejected file (state machine 5.5) |
| `pat-Uploading` | PAT-16 · Upload · in progress | M4 | 7th | F9 | Gated on a flagged screening; accepted formats and limit text from D2 |
| `pat-Validating` | PAT-17 · Upload · validating | M4 | 7th | F9 | Steps: file format, image readable, brain MRI check (what that check is in Phase 1: D2) |

## Patient · appointments

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `pat-Appointment` | PAT-37 · Appointment detail | M2 | 7th | F12 | Cancel (confirmation dialog in cmp-Dialogs1) and Reschedule (D5). "Type" not in the ERD, left out. "Linked" shows the latest screening and scans; the AI result row is 8th |
| `pat-Appointments` | PAT-30 · Appointments | M2 | 7th | F12 | Tabs Upcoming / Past / Cancelled. "Requested" = PENDING; "Past" is derived from the date (no "Completed" state, 5.5). "Type" not in the ERD, left out |
| `pat-AppointmentsEmpty` | PAT-31 · Appointments · empty | M2 | 7th | F12 |  |
| `pat-Book` | PAT-34 · Book appointment | M2 | 7th | F11 | Slots from fixed clinic hours (D4) |
| `pat-BookConfirmed` | PAT-36 · Booking confirmation | M2 | 7th | F11 | "Add to calendar" is not built (no data or SRDS need) |
| `pat-BookSlotTaken` | PAT-35 · Book · slot unavailable | M2 | 7th | F11 | Slots from fixed clinic hours (D4) |
| `pat-DoctorProfile` | PAT-33 · Doctor profile | M2 | 7th | F11 | Name, specialization and PMDC (license_no) only. Hospital, experience, languages and fee not in the ERD, left out. Next slots from fixed clinic hours (D4) |
| `pat-FindDoctor` | PAT-32 · Find a doctor | M2 | 7th | F11 | Search by name, Specialty filter. City not in the ERD, left out |
| `pat-Reschedule` | PAT-38 · Reschedule appointment | M2 | 7th | F12 | D5 |

## Patient · reports & history

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `pat-Compare` | PAT-46 · Compare results over time | M11 | 8th | – | Not in the SRDS; ask in the 8th |
| `pat-History` | PAT-43 · Assessment history | M11 | 8th | – | UC-12 / SFR-021 |
| `pat-HistoryEmpty` | PAT-44 · History · no records found | M11 | 8th | – | UC-12 / SFR-021 |
| `pat-HistoryRecord` | PAT-45 · History record detail | M11 | 8th | – | UC-12 / SFR-021 |
| `pat-Report` | PAT-41 · Report viewer | M10 | 8th | – |  |
| `pat-ReportDownloading` | PAT-42 · Report · downloading | M10 | 8th | – |  |
| `pat-Reports` | PAT-39 · Reports list | M10 | 8th | – |  |
| `pat-ReportsEmpty` | PAT-40 · Reports · empty | M10 | 8th | – |  |

## Patient · feedback & settings

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `pat-Feedback` | PAT-47 · Submit feedback | M10 | 8th | – | UC-11 |
| `pat-FeedbackError` | PAT-48 · Feedback · rating missing | M10 | 8th | – | UC-11 |
| `pat-FeedbackSent` | PAT-49 · Feedback submitted | M10 | 8th | – | UC-11 |
| `pat-MyFeedback` | PAT-50 · My feedback | M10 | 8th | – | UC-11 |
| `pat-NotifSettings` | PAT-54 · Notification settings | – | Not built | – | No notifications (strict ERD) |
| `pat-Notifications` | PAT-56 · Notifications centre | – | Not built | – | No notifications (strict ERD) |
| `pat-Password` | PAT-53 · Change password | M1 | 7th | F3 |  |
| `pat-Privacy` | PAT-55 · Privacy and data | – | Not built | – | Not in the SRDS |
| `pat-Profile` | PAT-51 · Profile | M1 | 7th | F4 | Fields as D3 (age in place of date of birth; City not in the ERD, left out). Email read-only. Tabs: Profile, Password only |
| `pat-ProfileEdit` | PAT-52 · Edit profile | M1 | 7th | F4 | Fields as D3 (age in place of date of birth; City not in the ERD, left out). Email read-only. Tabs: Profile, Password only |

## Doctor

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `doc-AnalysisFailed` | DOC-25 · Analysis failed or pending | M5–M7 | 8th | – |  |
| `doc-AnalysisRunning` | DOC-22 · Run analysis · in progress | M6–M7 | 8th | – |  |
| `doc-Appointment` | DOC-07 · Appointment detail | M2 | 7th | F12 | "Cancel" is not built (only the patient cancels, UC-06). "Open case" is 8th. "Type" not in the ERD, left out |
| `doc-Appointments` | DOC-06 · Appointments list | M2 | 7th | F12 | "Type" not in the ERD, left out |
| `doc-Availability` | DOC-08 · Manage availability | – | Not built | – | Fixed clinic hours (D4) |
| `doc-Calendar` | DOC-05 · Appointments calendar | M2 | 7th | F12 | Week view of the doctor's appointments. "Availability" button not built (fixed clinic hours) |
| `doc-CaseReview` | DOC-14 · Case review workspace | M9 | 8th | – | UC-09 |
| `doc-Dashboard` | DOC-01 · Doctor dashboard | M1 | 7th | F7 | Phase 1: Today's appointments and Patients tiles, Today list. Pending reviews, Reports this week and the review queue are 8th. "Type" in the Today list not in the ERD, left out. Today = PENDING ("Requested") and CONFIRMED appointments; with the review queue gone the Today card spans the width. Patients = D11 |
| `doc-Explain` | DOC-24 · Explainability viewer · side by side | M8 | 8th | – |  |
| `doc-Navigation` | DOC-03 · Navigation | M1 | 7th | F7 | Phase 1 items: Dashboard, Appointments, Patients, MRI scans, Settings. Hide Review queue and Reports (8th). Quick actions: Upload scan only (New report is 8th, Availability not built) |
| `doc-NoAnalysis` | DOC-15 · Case · no analysis available | M9 | 8th | – | UC-09 |
| `doc-NotifSettings` | DOC-35 · Notification settings | – | Not built | – | No notifications (strict ERD) |
| `doc-Notifications` | DOC-36 · Notifications centre | – | Not built | – | No notifications (strict ERD) |
| `doc-Password` | DOC-34 · Change password | M1 | 7th | F3 |  |
| `doc-Patient` | DOC-12 · Patient profile (doctor view) | M2 | 7th | F13 | Header: name, ID, gender, age; "Upload scan". Tiles: Screening, Scans, Visits (Latest result is 8th). Tabs: Overview and Scans (History and Reports are 8th). Contact: phone and email; City not in the ERD, left out. "Open case" is 8th |
| `doc-PatientHistory` | DOC-18 · Patient assessment history | M11 | 8th | – | UC-12 |
| `doc-Patients` | DOC-10 · My patients | M2 | 7th | F13 | My patients (D11). Columns: name, ID, age, last visit. "Last result" and the Stage filter are 8th |
| `doc-PatientsEmpty` | DOC-11 · Patients · empty | M2 | 7th | F13 |  |
| `doc-Pending` | DOC-02 · Pending verification holding page | M1 | 7th | F5 | The only page a pending doctor sees after login; "Submitted" = created_at (decided 5 Dec 2026) |
| `doc-Profile` | DOC-32 · Doctor profile | M1 | 7th | F4 | Full name, email (read-only), Specialty, PMDC (read-only: changing it needs re-verification). Hospital and phone not in the ERD, left out |
| `doc-ProfileEdit` | DOC-33 · Edit profile | M1 | 7th | F4 | Full name, email (read-only), Specialty, PMDC (read-only: changing it needs re-verification). Hospital and phone not in the ERD, left out |
| `doc-Queue` | DOC-13 · Cases awaiting review | M9 | 8th | – | UC-09 |
| `doc-Remarks` | DOC-16 · Add clinical remarks | M9 | 8th | – | UC-09 |
| `doc-Report` | DOC-31 · Report viewer | M10 | 8th | – | UC-10 |
| `doc-ReportBlocked` | DOC-29 · Report · missing data blocked | M10 | 8th | – | UC-10 |
| `doc-ReportEditor` | DOC-28 · Report preview and editor | M10 | 8th | – | UC-10 |
| `doc-ReportSaved` | DOC-30 · Report saved | M10 | 8th | – | UC-10 |
| `doc-ReportSelect` | DOC-27 · Generate report · select assessment | M10 | 8th | – | UC-10 |
| `doc-Reports` | DOC-26 · Reports list | M10 | 8th | – | UC-10 |
| `doc-Requests` | DOC-04 · Appointment requests | M2 | 7th | F12 | "Accept" confirms (PENDING → CONFIRMED). "Decline" is not built (no such transition in 5.5). "Type" not in the ERD, left out |
| `doc-RequestsEmpty` | DOC-09 · Requests · empty | M2 | 7th | F12 |  |
| `doc-Result` | DOC-23 · Analysis result (clinical view) | M6–M7 | 8th | – |  |
| `doc-Reviewed` | DOC-17 · Case reviewed confirmation | M9 | 8th | – | UC-09 |
| `doc-ScanViewer` | DOC-21 · MRI scan viewer | M4 | 7th | F10 | Same as PAT-21 |
| `doc-Scans` | DOC-19 · Patient MRI scans | M4 | 7th | F10 | Same columns as PAT-13 |
| `doc-UploadScan` | DOC-20 · Upload MRI for patient | M4 | 7th | F9 | Gated; patient chosen from the doctor's patients (D11) |

## Admin

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `adm-Application` | ADM-05 · Doctor application detail | M1 | 7th | F5 | "Approve" verifies (CMP: Approve doctor), "Reject" rejects with no reason stored. Hospital, phone and Documents not in the ERD, left out |
| `adm-Audit` | ADM-18 · Activity and audit log | M1 | 8th | – | Admin extras (SFR-020) |
| `adm-Dashboard` | ADM-01 · Admin dashboard | M1 | 7th | F7 | Phase 1: Users, Doctors and Pending verifications tiles, Pending verifications list. "Scans analysed" tile is 8th; "Scans per month" counts uploaded scans |
| `adm-DoctorUser` | ADM-11 · User detail · doctor | M1 | 7th | F6 | Specialty and PMDC; Hospital and phone not in the ERD, left out |
| `adm-Document` | ADM-06 · Licence document preview | – | Not built | – | No licence file (strict ERD) |
| `adm-Feedback` | ADM-14 · Feedback list | M10 | 8th | – | UC-11 (D8) |
| `adm-FeedbackDetail` | ADM-15 · Feedback detail | M10 | 8th | – | UC-11 (D8) |
| `adm-FeedbackEmpty` | ADM-16 · Feedback · empty | M10 | 8th | – | UC-11 (D8) |
| `adm-Navigation` | ADM-02 · Navigation | M1 | 7th | F7 | Phase 1 items: Dashboard, Verifications, Users, Settings (opens the admin's account, view only; decided 5 Dec 2026). Hide Feedback, Statistics, Audit log (8th) and Questionnaire (not built) |
| `adm-PatientUser` | ADM-10 · User detail · patient | M1 | 7th | F6 | Profile fields as D3; Joined = created_at, Last login from Supabase. City not in the ERD, left out |
| `adm-Profile` | ADM-21 · Admin profile and password | M1 | 7th | F4 | Built as the patient Settings profile card, view only: no tabs, no Edit, no password card (decided 5 Dec 2026) |
| `adm-Questions` | ADM-19 · Questionnaire management | – | Not built | – | Questionnaire is fixed |
| `adm-Settings` | ADM-20 · System settings | M1 | 8th | – | Admin extras (SFR-020) |
| `adm-Stats` | ADM-17 · System statistics | M1 | 8th | – | Admin extras (SFR-020) |
| `adm-StatusFailed` | ADM-13 · Status update failed | M1 | 7th | F6 | Also shown on the user's page |
| `adm-UpdateStatus` | ADM-12 · Update account status | M1 | 7th | F6 | Statuses Active and Blocked only; "Deactivated" and "Reason" not in the ERD, left out |
| `adm-Users` | ADM-08 · All users | M1 | 7th | F6 | "Last active" = Supabase last sign-in. Patients and Doctors tabs (Verifications tab style) instead of the Role chip and Role column; only patients and approved doctors; Status chip opens a small menu card (All, Active, Blocked); 20 per page with "Showing 1–20 of N" and Previous / Next under the table (decided 5 Dec 2026). Name opens the user's page, "⋯" opens ADM-12 |
| `adm-UsersNoResults` | ADM-09 · Users · no results | M1 | 7th | F6 | "Clear filters" shows only when a search or filter is set |
| `adm-Verifications` | ADM-03 · Pending doctor verifications | M1 | 7th | F5 | Tabs Pending / Approved / Rejected. "Submitted" = created_at |
| `adm-VerificationsEmpty` | ADM-04 · Verifications · empty | M1 | 7th | F5 | Tabs stay above the empty state so Approved and Rejected stay reachable; empty Approved/Rejected tabs use the same pattern ("No approved doctors", "No rejected applications"); approved by Muhammad Yahya, 5 Dec 2026 |
| `adm-VerifyHistory` | ADM-07 · Verification history | M1 | 7th | F5 | Doctor, decision, by (verified_by, set on approve and reject). "Date" not in the ERD, left out. The Approved and Rejected tabs each list their own decisions |

## Dialogs & components

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `cmp-Badges` | CMP-21 · Status badges, stages and buttons | All | 7th | F15 | Stage tags are 8th |
| `cmp-Dialogs1` | CMP-01–06 · Dialogs · confirmations | All | 7th | F15 | Phase 1: Cancel appointment, Log out, Approve doctor, Block user. "Delete scan" not built; "Run analysis" is 8th |
| `cmp-Dialogs2` | CMP-07–12 · Dialogs · actions | All | 7th | F15 | Phase 1: Update status (Active/Blocked, no reason), Reject application (no reason), Unsaved changes. "Share report" is 8th |
| `cmp-Dialogs3` | CMP-13–14 · Dialogs · disclaimer and consent | M4 | 7th | F9 | Data consent (CMP-14) before upload: D10 (nothing is stored, no ERD field). Medical disclaimer (CMP-13) is 8th, with AI results |
| `cmp-Lightbox` | CMP-15 · Image lightbox | M4 | 7th | F10 | Heatmap overlay is 8th |
| `cmp-ListControls` | CMP-18–20 · List controls | All | 7th | F15 |  |
| `cmp-Menus` | CMP-16–17 · Menus and dropdowns | All | 7th | F15 | "Delete" (scan) not built; stage items are 8th |
| `cmp-MobileNav` | CMP-22 · Mobile navigation | All | 7th | F7 | Built in F7 for every role (decided 6 Dec 2026): bottom bar without Reports (8th); doctor and admin get the same pattern with their items; the menu adds a close button and the user card with log out; logo in its normal colours. Other pages at phone width: F15 |

## Notifications & emails

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `ntf-Centre` | NTF-26 · Notifications panel | – | Not built | – | No notifications (strict ERD) |
| `ntf-CentreEmpty` | NTF-27 · Notifications · empty | – | Not built | – | No notifications (strict ERD) |
| `ntf-DoctorAdminEvents` | NTF-02–21 · Event notifications · doctor and admin | – | Not built | – | No notifications (strict ERD) |
| `ntf-EmailBase` | NTF-28 · Email template base layout | M1 | 7th | F2 | Layout for the Supabase Auth emails |
| `ntf-EmailsDoctorAdmin` | NTF-E2 · Emails · doctor and admin | M1 | 7th | F2 | None of these are sent in Phase 1 (notifications not built); layout reference only |
| `ntf-EmailsPatient` | NTF-E1 · Emails · patient | M1 | 7th | F2 | Only "Verify your email" (and the reset email in the same layout); the others are notifications (not built) |
| `ntf-PatientEvents` | NTF-01–20 · Event notifications · patient and shared | – | Not built | – | No notifications (strict ERD) |
| `ntf-Toasts` | NTF-22–25 · Toast messages | All | 7th | F15 | "New notification" toast not built. "Changes saved" built with F3/F4 (password change, profile save) |

## Loading states

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `load-App` | ERR-15 · Global page loader | All | 7th | F15 |  |
| `load-Dashboard` | ERR-16a · Skeleton · dashboard | All | 7th | F15 |  |
| `load-Detail` | ERR-16c · Skeleton · detail page | All | 7th | F15 |  |
| `load-Inline` | ERR-16d–f · Inline loaders | All | 7th | F15 |  |
| `load-Processing` | ERR-16g · Processing loader | M5–M8 | 8th | – | Analysis progress |
| `load-Table` | ERR-16b · Skeleton · table | All | 7th | F15 |  |
| `load-TopBar` | ERR-16h · Page transition loader | All | 7th | F15 |  |

## Empty patterns

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `empty-Pattern` | ERR-17 · Empty-state pattern | All | 7th | F15 |  |
| `empty-SearchNoResults` | ERR-18 · Search · no results | All | 7th | F15 |  |

## Error pages

| File | Code and title | Module | Phase | Feature | Notes |
| --- | --- | --- | --- | --- | --- |
| `err-401` | ERR-03 · 401 · login required | All | 7th | F15 |  |
| `err-403` | ERR-02 · 403 · access denied | All | 7th | F15 |  |
| `err-404` | ERR-01 · 404 · page not found | All | 7th | F15 |  |
| `err-500` | ERR-04 · 500 · server error | All | 7th | F15 |  |
| `err-503` | ERR-05 · 503 · maintenance | All | 7th | F15 |  |
| `err-AIService` | ERR-06 · AI service unavailable | M5–M8 | 8th | – |  |
| `err-Browser` | ERR-13 · Unsupported browser | All | 7th | F15 |  |
| `err-DownloadFailed` | ERR-11 · Download failed | M10 | 8th | – |  |
| `err-FormValidation` | ERR-14 · Form validation pattern | All | 7th | F15 |  |
| `err-NotFound` | ERR-12 · Record not found | All | 7th | F15 |  |
| `err-Offline` | ERR-08 · Offline banner | All | 7th | F15 |  |
| `err-Print` | ERR-20 · Print view of report | M10 | 8th | – |  |
| `err-ReportFailed` | ERR-10 · Report generation failed | M10 | 8th | – |  |
| `err-SessionWarning` | ERR-19 · Session timeout warning | M1 | 7th | F1 |  |
| `err-Timeout` | ERR-09 · Request timeout | All | 7th | F15 |  |

## Totals

Phase 1 (7th): 134 boards · Phase 2 (8th): 47 · not built: 12 · waiting on a decision (D16): 2 · logo sheet: 1.

Online design canvas (team access only): https://claude.ai/artifact/THNCoqnPDyyErYyGPXkinJ. It still shows the old half-disc logo; the kit copies have the brain logo.
