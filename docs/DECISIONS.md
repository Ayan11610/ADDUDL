# ADDUDL decisions

This file records what the team has decided and what is still open. Where a decision differs from the SRDS or the boards, the decision wins (see `CLAUDE.md` section 2).

**Rule for Claude Code:** never choose an open decision yourself. When a task depends on one, ask the user, show the options and the recommendation below, then record the answer here (date and who decided) and move it to "Decided".

## Open decisions (ask when building the feature that needs them)

"SRDS impact" says whether an option needs the SRDS to change. The team keeps SRDS changes to the minimum, so options with no impact are preferred.

| ID | Question | Options | Recommendation | SRDS impact | Needed by |
| --- | --- | --- | --- | --- | --- |
| D12 | How AD appears in results and reports under dataset Option B (`docs/DATASET.md`) | Its own label, or reported as the most advanced stage | Decide in the 8th semester | Deviation noted in the final report | 8th |

## Decided

### Name and login email rules, 8 Dec 2026 (decided by Muhammad Yahya)

- A full name takes letters only (any alphabet), words separated by spaces; no digits or special characters, so hyphens, apostrophes and dots are refused too. Extra spaces are trimmed. Applies to registration, profile edit and the Contact form, in the frontend and the backend. Message: "Use letters only".
- The login pages (main and admin console) refuse an email that is not in name@domain form, with "Enter a valid email" under the field, before Supabase is asked. Registration and Forgot password already did.

### F16 Hardening and demo data, 8 Dec 2026 (decided by Muhammad Yahya)

- **Deployment is skipped for now.** F16 goes on without the host, HTTPS or the dry run; those come back when the team chooses the host.
- **Demo data:** a seed script, `backend/app/scripts/seed_demo.py`, creates the accounts, screenings and appointments, and can remove them again. The demo password is read from `.env` and never committed. MRI scans are uploaded through the app with real images from the team's dataset; no images are committed or generated for the demo.
- **Secure headers:** left to deployment, for both frontend and backend.
- **Database exposure (open since 5 Dec 2026):** an Alembic migration revokes the `anon` and `authenticated` roles' access to ADDS's tables, including tables made later. The backend connects as the database owner, so it is not affected. No tables or columns change.

### F14 Public website, 8 Dec 2026 (decided by Muhammad Yahya)

- **D9 Contact form: option A.** "Send message" opens the visitor's email app addressed to the support email, with the name, email and message filled in. Nothing is stored and no backend endpoint is added.
- **Support email: `adds.cuiwah@gmail.com`.** Used by the D9 contact form, the Contact page details and the legal pages, in place of the board's `support@adds.pk`.
- **D17 Legal page text: Claude Code drafts from the SRDS.** Draft in `docs/LEGAL-TEXT.md` (8 Dec 2026). The team approves it before F14 is marked done.
- **Contact page:** shows Email (`adds.cuiwah@gmail.com`) and Address only; the board's placeholder phone row is left out.
- **FAQ answers:** the board has questions only. Claude Code drafts short answers in `docs/LEGAL-TEXT.md`, approved with the legal text. Answers about analysis time and reports say they come in a later release.
- **Cookie banner:** Accept hides it and remembers the choice in the browser only. Settings opens the Privacy policy (ADDS stores only the sign-in session and this choice, so there is nothing to switch off).
- **Footer on public pages:** the existing auth-page footer look, with "© 2026 ADDS · Disclaimer · Privacy · Terms", so the legal pages can be reached (the public boards have no footer).
- **Applied by Claude Code with these answers (to confirm):**
  - The footer also links **About**: the board's navigation has no About item, so it could not be reached otherwise.
  - The marketing examples are kept as drawn, as static content, on the landing page (SCREENS.md note), How it works, For doctors and About: the sample result card, the example output bars, the sample case table and "Four-stage deep learning model". None of it is a real record and nothing is predicted.
  - Buttons into the app: "Get started" opens the role choice, "Start screening" opens the patient screening, "Apply as doctor" opens doctor registration, and a doctor's Book or name opens the patient booking pages. Signed-out visitors go to login first (the page is not remembered, decided 5 Dec 2026).
  - `/` now shows the landing page to everyone, signed in or not. The auth pages' logo, "Back to home" and 404 "Go home" (when signed out) lead there.
  - The public Find a doctor uses the same list as the patient's page (search and Specialty; City left out, decided 6 Dec 2026).
  - The contact email's subject is "ADDS contact: <name>", and its body is the message, then the name and email. The message is capped at 1,500 characters because some email apps cut off long mail links. The form asks before leaving with typed text, like every other form.
  - The legal pages say "Updated 8 Dec 2026" (the draft date), in place of the board's "1 Nov 2026".
  - Below 1200 px the navigation folds into a menu button; below 1024 px the grids stack. The boards are desktop only.

### F15 Global states, 8 Dec 2026 (decided by Muhammad Yahya)

- **F15 is built by Muhammad Yahya.**
- **Unsaved changes (cmp-Dialogs2):** the router changes from `BrowserRouter` to a data router (`createBrowserRouter`, same routes, no new package) so in-app navigation can be stopped. "Unsaved changes / Leave without saving?" with Stay and Leave shows on profile edit, password change, registration, booking, reschedule, a screening in progress and an upload with a file chosen. Closing or reloading the tab shows the browser's own prompt.
- **Offline banner (err-Offline):** the board's look with the text "You're offline. Reconnect to save changes." (ADDS keeps nothing offline, so "Changes will sync" would not be true).
- **500 and 503:** when a page's data fails to load with a server error, ERR-04 "Something went wrong" replaces the page, with Try again. Any 503 from the server shows ERR-05 "Under maintenance" with Refresh. A failed save keeps the red alert inside its form.
- **Unsupported browser (ERR-13):** shown from `index.html` when the browser is too old to run the app; "Update browser" opens browsehappy.com.
- **Applied by Claude Code with these answers (to confirm):**
  - A network failure and a 15-second timeout both show "Request timed out" with Try again (ERR-09); every backend request now stops after 15 s (`REQUEST_TIMEOUT_MS`).
  - "Record not found" (ERR-12) replaces the old "does not exist" alerts on detail pages, with a button back to their list ("Back to scans", "Back to appointments", "Back to history", "Back to doctors", "Back to patients", "Back to users", "Back to verifications"). A refusal (403, 409) still shows its own message.
  - Any unknown address shows the 404 page, also inside a role's area (after the sign-in check); "Go home" opens the user's dashboard, or the start page when signed out.
  - ERR-03 (401 page) is not shown: signed-out users go straight to login (decided 5 Dec 2026). `load-App` is not used: the branded loader decided on 5 Dec 2026 stays.
  - Skeletons: dashboards use load-Dashboard with as many tiles as the dashboard has; lists use load-Table; detail pages and the calendar use load-Detail; a tab inside a page (users, verifications, a patient's scans) shows only the skeleton rows. A search keeps its results on screen while the next ones load, so the search box never disappears.
  - The top-bar loader runs across the top of the window while any backend request is in flight, after 0.2 s so quick answers do not flash it.
  - "2 fields need attention" (ERR-14) is shown on the profile and password forms. The registration steps keep their own auth-board errors.
  - "Upload failed" (NTF-23) shows when the connection drops or the server fails during an upload, and the drop zone returns. Rejected files keep PAT-18 and PAT-19.
  - The "Session expires in 2 min" toast (NTF-24) is not built: the ERR-19 session dialog already gives that warning.
  - Leaving does not ask after a save, on logout or when the session ends. The profile form's Cancel button discards the edit without asking.
  - Backend: an unexpected error now answers 500 `{"detail": "Something went wrong.", "code": "SERVER_ERROR"}` with the CORS header, so the browser can show ERR-04 (before, the browser saw a network failure).

### F13 Doctor: my patients, 7 Dec 2026 (decided by Muhammad Yahya)

- **F13 is built by Muhammad Yahya** (D14 gave it to Ayan).
- **Last visit** (DOC-10) is the date of the latest `CONFIRMED` appointment with this doctor that has already happened; "—" if none yet.
- **Visits tile** (DOC-12) counts the `CONFIRMED` appointments with this doctor whose date has passed. The doctor never sees the patient's appointments with other doctors.
- **Recent** (DOC-12 Overview) lists the latest 5 of: screenings (with the risk level chip), MRI uploads ("MRI uploaded") and those past visits ("Consultation").
- **Applied by Claude Code with these answers (to confirm):** search matches the name or the patient ID; 20 per page with the users page's Previous / Next pager; the list is ordered by last visit, newest first; the search box is hidden on "No patients yet" (as on the board) and "No patients match your search" has "Clear search"; with "Latest result" (8th) gone, the Screening tile is the dark "hero" tile and shows the risk level, not the score (as decided for F8); the tiles show on Overview only, as the boards draw them; "Upload scan" opens the upload page with this patient already chosen; on the doctor's appointment detail, the patient's name opens their profile once they are the doctor's patient (D11); `GET /scans?patient_id=` gives one patient's scans and refuses (403) a patient who is not the doctor's.

### D5 and F12 Appointments, 7 Dec 2026 (decided by Muhammad Yahya)

- **F12 is built by Muhammad Yahya** (D14 gave it to Ayan; the rest of D14 is unchanged).
- **D5 reschedule (option A):** Reschedule cancels the old appointment and creates a new `PENDING` one for the new slot with the same doctor and reason, in one transaction (only the states of figure 5.5; `cancel()` and `book()` of sequence 5.4.6). The patient sees one action ("Confirm new time"); the doctor accepts the new request again. If the new slot cannot be booked (taken, own clash, not offered), nothing changes.
- **Accept on the doctor's detail page (option A):** DOC-07 shows "Accept" for a `PENDING` appointment, in place of the board's Cancel and Open case (neither is built). A confirmed appointment has no buttons there.
- **Calendar (option A):** the week calendar (DOC-05) shows confirmed appointments and requests; a request is drawn in the "Requested" sand colour with "Requested" under the name. An entry not on the hour shows its time. Weekdays only; on a weekend the next week opens. It is opened from the dashboard's "Calendar →".
- **Applied by Claude Code with these answers (to confirm):** an appointment whose date has passed can no longer be accepted, cancelled or rescheduled (409); the doctor's Requests list shows only requests that are not past; the doctor's "Appointments" menu item shows the number of open requests, as the boards show a count there; the tabs stay above "No pending requests", as on the verifications page; the "Linked" card shows a doctor the patient's latest scan and screening only once the patient is theirs (D11), otherwise "Shown once you accept an appointment with this patient."; Accept, cancel and reschedule show the "Changes saved" toast.

### D4 and F11 Find a doctor and booking, 6 Dec 2026 (decided by Muhammad Yahya)

- **F11 is built by Muhammad Yahya** (D14 gave it to Ayan; the rest of D14 is unchanged).
- **D4 clinic hours:** Monday to Friday, 09:00 to 17:00 (last slot 16:30), 30-minute slots, bookable from now up to 28 days ahead, the same for every verified doctor. Values in the backend `.env` (`CLINIC_DAYS`, `CLINIC_START`, `CLINIC_END`, `SLOT_MINUTES`, `BOOKING_WINDOW_DAYS`). Slots that have already started today are not offered (Pakistan time).
- **No double booking:** a doctor's slot is free when no PENDING or CONFIRMED appointment uses it (cancelled ones free it). A patient also cannot hold two PENDING or CONFIRMED appointments at the same date and time with any doctor. The patient's and doctor's rows are locked while a booking is saved, so two people racing for one slot cannot both get it.
- **Public Find a doctor page (PUB-06)** is built with the public site in F14. F11 already opens the doctor list (`GET /doctors`) without login for it; the profile and slots are for patients.
- **The patient's appointment list (pat-Appointments PAT-30, pat-AppointmentsEmpty PAT-31) is built now, with F11** (decided the same day: after booking, the patient must see what they booked). Tabs Upcoming, Past and Cancelled; columns Date, Time, Doctor, Status ("Requested" = PENDING, "Confirmed", "Cancelled"); "Past" comes from the date; Type is left out (not in the ERD). Upcoming is nearest first, Past and Cancelled newest first. "Appointments" in the menu, the dashboard's "All →" and "View appointment" on the confirmation open it. The detail page (PAT-37), cancelling, rescheduling (D5) and the doctor's side stay in F12. Find a doctor has a "Back to appointments" button (left arrow, like the screening detail's "Back to history") and its "Appointments /" breadcrumb is a link (decided the same day).
- **Screens:** the doctor's name on a card opens the profile (PAT-33), at `/patient/appointments/doctors/<id>`. The profile shows PMDC only (hospital, experience, languages and fee are not in the ERD) and the next three days with free times, up to six times a day then "+N more". A doctor with no free slot shows "No free slots" instead of "Available". The calendar has previous and next month arrows (no board shows them; the 28-day window can span two months). Confirm booking stays disabled until a time is chosen; the reason is optional (up to 500 characters). After a refused booking the slots reload, the taken time shows struck out and no time stays selected.

### F10 MRI scan list and viewer, 6 Dec 2026 (decided by Muhammad Yahya)

- **F10 is built by Muhammad Yahya** (D14 gave it to Ayan; the rest of D14 is unchanged).
- **Doctor's "MRI scans"** opens one list of the scans of all the doctor's patients (D11), in the PAT-13 table with a Patient column (name · ID) and "Upload scan". No board shows this page. The per-patient Scans tab (doc-Scans DOC-19) is built with the patient profile in F13 and reuses the same table.
- **Zoom** happens in the lightbox (CMP-15): click the image in the scan window to open it full screen; zoom with the mouse wheel, a pinch or "−" / "+" buttons (styled like its Download and Close buttons), drag to move a zoomed image, Escape closes. The viewer page itself has no zoom controls.
- **Left out of the boards:** Type column and "T1 axial" (not in the ERD), "Analysed" / "Not analysed" and "Analyse", "Run analysis", the View card (slice control and heatmap toggle), Slices row. The status chip reads "Uploaded". The image chip shows the scan ID. The doctor's viewer subtitle adds the patient (date · name · ID).
- **Empty list** uses the team's empty-state card (decided 5 Dec 2026), not the board's bare centred version.
- **Sizes** under 1 MB show in KB (for example "46.8 KB") so a small file never reads "0.0 MB".
- **Images** are streamed by the backend from the private bucket with `Cache-Control: no-store`; Download saves the file as `<scan ID>.png` or `.jpg`.

### D2, D10 MRI upload (F9), 6 Dec 2026 (decided by Muhammad Yahya)

- **F9 is built by Muhammad Yahya** (D14 gave it to Ayan; the rest of D14 is unchanged).
- **D2 formats and checks:** PNG and JPG only, up to 50 MB. The board's format line reads "JPG or PNG · max 50 MB"; the slice control is left out. `validateScan` (`backend/app/services/scan_validation.py`) checks, in order: size; file format (extension `.png`, `.jpg` or `.jpeg`, and the real type must agree); image readable (decodes fully); brain MRI check. In Phase 1 the brain MRI check is rule based (made stricter the same day): greyscale, at least 128 × 128 px, not blank, roughly square (sides within 1.5 : 1), mostly dark edges (at least 60 % of a 5 % edge strip is background) and one bright shape near the middle (10 to 85 % of the image, centre within 20 % of the image centre). It makes a random picture unlikely to pass, not impossible (for example a greyscale portrait on a black background passes); a model check may replace it in the 8th semester. `file_size` is stored in bytes; `file_format` is `PNG` or `JPEG`.
- **D10 gate and consent:** the gate uses the empty-state pattern (ERR-17) with a lock icon. Patient: "Take the screening first" with "Start screening", or "Your latest screening did not recommend an MRI" with "Book a doctor". Doctor: the reason only, for the chosen patient. A latest screening that is still being evaluated counts as not recommended. The data consent dialog (CMP-14) is left out. The gate screen was shown to and approved by Muhammad Yahya the same day.
- **Packages:** Pillow (image checks) and python-multipart (FastAPI file upload) added to `backend/pyproject.toml`.
- **Validation screen (PAT-17):** the backend runs every check in one request, so the three steps show "Checking" until the answer comes back, then the success or rejection screen.

### D1 Screening questions and scoring (F8), 6 Dec 2026 (decided by Muhammad Yahya)

Replaces the earlier draft (20 Never-to-Very-often questions, score out of 30). The content follows the team's screening brief (AD8 + Mini-Cog-style tasks + rule-based expert system); the data model is unchanged.

- **Questionnaire** `QN-1` "ADDS Cognitive Screening", version 1.0, 25 questions in this order: About you (who is answering, years of education), Safety check (4 red flags), Remember three words, 8 AD8-style questions, Clock (10 past 11), Today's date (year, month, date, day of week), Recall the three words, Health background (family history of dementia, diabetes, high blood pressure, previous stroke). One question per screen, as on the question board.
- **AD8 wording** is neutral wording covering the eight AD8 areas until permission for the official wording is confirmed. **No references or credit lines on the questionnaire screens** (decided the same day; the brief asked for AD8 and Mini-Cog credits). The four word lists stay in code; one is picked at random per screening.
- **Scoring:** AD8 0–8 (Yes counts; Don't know counts 0); recall 0–3 (any order, case ignored, one typo allowed in words of 5+ letters); clock 0 or 2 (minute 8–12, hour hand 10.5–11.75); Mini-Cog = recall + clock (0–5); orientation 0–4 (date within one day, Pakistan time). `total_score` = AD8 + (5 − Mini-Cog) + orientation errors, 0 to 17, saved but **not shown**: the screens show the risk level instead, which a lay person understands better (decided the same day). The result and detail tiles are Risk level, MRI recommended and Questions; history drops the Score column; the dashboard tile is "Screening risk" and Recent activity shows a risk chip; the dashboard API returns `latest_risk_level` instead of `latest_score`.
- **Rules** (in `backend/app/services/screening/rules.json`, first match wins): R1 any red flag → URGENT, no MRI; R2 AD8 ≥ 2 and (Mini-Cog ≤ 2 or orientation errors ≥ 2) → HIGH, MRI; R3 AD8 ≥ 2 or Mini-Cog ≤ 2 or orientation errors ≥ 2 → MODERATE, MRI; R4 (AD8 = 1 or Mini-Cog = 3) with a risk factor → MODERATE, no MRI; R5 → LOW. `screening_engine` ENG-1: `adds-screening-v1`, threshold 2 (the AD8 cut-off).
- **A Yes in the safety check submits at once** (R1); only the About you answers are required then. Otherwise every question must be answered (PAT-06).
- **Stored in `responses`:** the answers by question id, plus the section scores, rule fired, reasons and word list under the reserved key `_evaluation`. If evaluation fails, the answers are saved with the result empty (PAT-10) and the result is worked out when the screening is opened; if the request itself fails, ERR-07 keeps the answers in the browser for Retry.
- **Result page (PAT-09)** adds the rule's message, a "Why?" list, "View history" and the disclaimer. An urgent result shows the urgent-care message and no "Upload MRI". "Upload MRI" and "Book doctor" link to the F9 and F11 routes.
- **Who reads a screening:** the patient; a doctor only for their own patient (D11). Admins do not.
- **Intro (PAT-04) also links to the history:** a "Screening history" button next to "Start screening", shown once the patient has at least one screening (decided the same day; the board shows only Start screening).
- **Detail (PAT-12) has a "Back to history" button** (arrow icon) where the board's Download was, besides the "Screening history /" breadcrumb (decided the same day).

### Phone and tablet layout for every built screen, 6 Dec 2026 (decided by Muhammad Yahya)

Brings the F15 "every Phase 1 screen usable at phone width" item forward for the screens built so far. No board shows these sizes, so the boards' look is kept and only the layout adapts.

- **Breakpoints:** phone below 768 px, tablet below 1024 px. They are added as overrides on top of the desktop rules, so desktop stays as on the boards.
- **Auth pages below 1024 px:** the green side panel is hidden; the white form card takes the full width (logo and Help on top, form, footer links).
- **Sizes on phones (minimal):** the boards' text sizes stay. On phones, inputs use 16 px text (iOS does not zoom on focus), buttons, tabs and the menu button are at least 44 px tall, and small text links get a 44 px tap area through padding without looking different. Desktop is unchanged.
- **Tables below 1024 px:** the table scrolls sideways inside its card, with a soft fade at the right edge while there is more to see.
- Full-height layouts use `100dvh`; the phone bars respect the safe-area insets.

### F7 phone layout (cmp-MobileNav), 6 Dec 2026 (decided by Muhammad Yahya)

- **Built now in F7** (the board was indexed under F15). Below 768 px wide the sidebar gives way to the phone layout of CMP-22: a top bar with the logo and a menu button, a bottom bar, and a full-screen menu.
- **Every role gets the same pattern** (the board shows only the patient). Bottom bar: patient Home, Scans, Visits, More (Reports is 8th); doctor Home, Visits, Patients, Scans, More; admin Home, Verifications (with the pending count), Users, More. "More" and the menu button open the menu with all the role's Phase 1 items.
- **The menu adds a close (X) button** in its top row and **the sidebar's user card** (name, role, log out with the "Log out?" dialog) at the bottom, so a phone user can log out. Escape or choosing an item closes it. The logo uses its normal colours (the board's white wordmark on the light panel is a leftover of the recolour).
- **Scope:** the phone navigation on every signed-in page, plus the three dashboards laid out for a phone (tiles two per row as on the board, sections stacked). The other pages are made phone-ready in F15.

### Loader after login, 6 Dec 2026 (decided by Muhammad Yahya)

- **The login loader waits for the dashboard:** after login the dashboard loads under the loading screen, which ends when both `BRAND_LOADER_MIN_MS` has passed and the dashboard's figures have arrived (or failed, which shows the dashboard's own error), capped at 15 s. A pending doctor's DOC-02 loads nothing, so only the minimum applies.
- **Refresh waits for the dashboard too (decided later the same day):** refreshing a dashboard keeps the loader until its figures are in, with no minimum time; refreshing any other page is unchanged.

### Changes across F1 to F7, 5 Dec 2026 (decided by Muhammad Yahya)

- **Login always opens the role's dashboard:** a protected page opened while signed out goes to login, and after login the user lands on their dashboard, not on that page (UC-01 step 5, sequence 5.4.1). The app does not remember the page; this also stops a previous account's page carrying over to the next login.

- **PMDC number is locked for doctors:** shown on the profile edit form as a locked field (canvas fill, lock icon, hint "Set at registration. It can't be changed."); the backend already refuses `license_no` in `PATCH /me` (422). Registration entry unchanged.
- **Empty states sit in a card:** one shared `EmptyState` (icon box, line, optional actions) inside a card with the section cards' surface, border and radius. Used by Users (no results) and the Verifications tabs. Icons and wording unchanged.
- **No logged-out screen (AUTH-22 removed):** confirming "Log out?" (sidebar or the session warning) shows the loading screen, ends the session and opens the login page. `/logged-out` and `LoggedOutPage` are deleted. Idle timeout still goes to login with "Session expired".
- **Branded loading screen (no board):** the logo mark breathing over the page background, the wordmark and a slim progress line; still for reduced-motion users. Shown on first load and refresh (no added delay; also as static markup in `index.html` while the app downloads), after accepted credentials until the dashboard, and after confirmed logout, for at least `BRAND_LOADER_MIN_MS` (1.5 s) at login and logout. A wrong password shows its error with no loader. Network failure or a 15 s timeout: "Could not reach ADDS. Check your connection and try again." with "Try again" on load, or as a login notice.
- **Status capsule on the admin's user page:** `.kv` rules now apply to its direct children only, so the chip keeps its own size (it was getting the row padding).

### Decisions for F7, 5 Dec 2026 (decided by Muhammad Yahya)

- **D11 Who counts as a doctor's patient:** a patient with at least one `CONFIRMED` appointment with that doctor. Used by the doctor dashboard's Patients tile and later by DOC-10, doctor uploads and scan access (F9, F10, F13).
- **New patient dashboard (PAT-02):** shown while the patient has no screening, no scan and no appointment; as soon as one exists, PAT-01.
- **Dashboard actions for features not built yet** (Start screening, Upload MRI, Book appointment / Find doctor, doctor Upload scan) are shown as on the boards and link to the routes those features will use; until each is built the link opens the "page not found" screen.
- **Tile rows:** with the 8th-semester tiles hidden, the remaining tiles share the row equally (patient 2, doctor 2, admin 3); the first keeps the dark green style.

### Decisions for F6, 5 Dec 2026 (decided by Muhammad Yahya)

- **F6 is built by Muhammad Yahya** (D14 gave it to Ayan; the rest of D14 is unchanged).
- **Who the Users list shows:** every patient and the doctors the admin has approved, Active or Blocked. Pending and rejected doctors appear only on Verifications (F5). Admins are not listed, so an admin cannot block themselves. Status filter: All, Active, Blocked.
- **Patients and doctors are kept separate:** the Users page has two tabs, Patients and Doctors (styled like the Verifications tabs), each with its own table, search, Status filter and paging. The board's Role chip and Role column are dropped.
- **Paging:** 20 users per page, with quiet "Previous" / "Next" buttons and "Showing 1–20 of N" under the table (no board; same button style as the boards).
- **Filter chips open a custom menu:** a small card under the chip in the boards' card style (white, card border and radius, pop-up shadow) listing the options, the chosen one marked. No board shows it open; Claude Code shows a screenshot for approval.
- **Blocking in Supabase:** blocking bans the user in Supabase Auth (ends their sessions and stops new logins) and sets BLOCKED; activating lifts the ban and sets ACTIVE. Their login shows AUTH-05 "Account blocked. Contact support."

### Decisions for F5, 5 Dec 2026 (decided by Muhammad Yahya)

- **F5 is built by Muhammad Yahya** (D14 gave it to Ayan; the rest of D14 is unchanged).
- **Pending doctor at login:** a doctor waiting for approval logs in and sees only the DOC-02 "Verification pending" page (clock icon, "Submitted" with the registration date `created_at`, Log out). The backend still refuses every other route for a pending account (state machine 5.5: access denied). This replaces the AUTH-03 login alert for pending doctors. Rejected and blocked accounts keep their login alerts (AUTH-04, AUTH-05).
- **`verified_by` on reject:** approving and rejecting both store the deciding admin in `doctor.verified_by`, so the verification history's "By" column is filled for both. `is_verified` stays false for rejected doctors.

### Decisions for F3 and F4, 5 Dec 2026 (decided by Muhammad Yahya)
- **Change password goes through the backend:** `POST /me/password` checks the current password with Supabase (sequence 5.4.3: `changePassword(oldPwd, newPwd)` → `verifyCredentials`), applies the password rules (see Field rules) and sets the new password. Forgot and reset password stay on the Supabase client (allowed for auth).
- **F3 and F4 are built together:** the Settings page is finished in one go (Profile and Password tabs).
- **Admin profile (ADM-21):** both cards, Account (name, email, role; read-only from `/me`) and Password. Replaced the same day by the Settings layout below.
- **Admin navigation:** the "Settings" item is shown and opens the admin's account, view only (see below). System settings (ADM-20) is still not built. This replaces the `adm-Navigation` note in `docs/SCREENS.md` that hides admin Settings.
- **Patient medical history on the profile:** shown and editable on PAT-51 and PAT-52 in the City position, as in registration (D3).
- **Changing the password keeps the user logged in** (replaces "success shows AUTH-20" for change password; AUTH-20 stays for the email reset). The backend checks the current password, then sets the new one with the user's own session, so that session stays and Supabase ends their other sessions. The form clears and the "Changes saved" toast (ntf-Toasts, NTF-22) confirms. The toast shows at the top right and closes after 4 seconds or with its X.
- **Saving a profile also shows the "Changes saved" toast.**
- **Stronger password rules, enforced in three places:** the rules under Field rules are checked in JavaScript (instant feedback), in the backend (registration and change password) and by Supabase's own password policy (minimum 8, lower, upper, numbers and symbols), so the reset page, which talks to Supabase directly, cannot set a weaker password. Supabase has no maximum or email check, so those two are app-only. The symbol set is Supabase's. The policy is applied by `python -m app.scripts.apply_auth_emails` (needs `SUPABASE_ACCESS_TOKEN`).
- **Method names follow class diagram 5.3:** the frontend reset call is `resetPassword(email)`.
- **Admin Settings is view only:** the admin "Settings" item opens the same Settings page as patients, with the profile card (name, email, role) but no tabs, no Edit and no password change, in place of the two-card `adm-Profile` board. The backend refuses `PATCH /me` and `POST /me/password` for admins (403). This follows use case 3.4 and sequence 5.4.3, which draw Manage Profile for Patient and Doctor only. Replaces the earlier same-day choice that let the admin edit their name and change the password there. An admin who forgets the password can still use "Forgot password?".

### Decisions for F2, 5 Dec 2026 (decided by Ayan)
- **F2 is built by Ayan** (D14 gave it to Muhammad Yahya).
- **Registration goes through the backend:** `POST /auth/register/patient` and `POST /auth/register/doctor` create the Supabase Auth user (which sends the verification email) and, in the same step, the `app_user` row and the patient or doctor row (sequence 5.4.2: register, createPatientProfile / createDoctorProfile). This replaces `POST /me/profile` in the plan: without a verified email there is no session to call it with, and a new doctor must reach the admin's verification list at once.
- **D3 Fields:** patient: Age (number, in the date-of-birth position), Gender, Phone (`contact_no`), optional Medical history text area (in the City position); City left out. Doctor: PMDC number (`license_no`), Specialty (`specialization`, fixed list); Hospital and Licence document left out.
- **Field rules:** full name required; valid email; password 8 to 72 characters, an uppercase and a lowercase letter, a number and a symbol, no space at either end, and not the same as the email ("At least 8 characters", "At most 72 characters", "No spaces at the start or end", "Add an uppercase letter", "Add a lowercase letter", "Add at least 1 number", "Add a symbol, like ! or #", "Must be different from your email"; hint "8+ characters, upper and lower case, a number and a symbol"; stronger rules decided 5 Dec 2026, replacing "8+ characters, 1 number"); age 18 to 120; gender Male or Female; phone a Pakistani mobile number, typed as `03XXXXXXXXX` (11 digits) or `+92 3XX XXXXXXX`, spaces and dashes ignored, saved as `+92 3XX XXXXXXX` ("Enter a number like 0300 0000000"; the field refuses a 12th digit as it is typed, and the backend answers "11 digits max"; 0 form and limit added 5 Dec 2026); PMDC number 3 to 6 digits, a hyphen and one letter (for example `12345-N`, the format of real PMDC numbers); specialty one of Neurology, Psychiatry, Geriatric medicine, Radiology, General medicine.
- **Screens:** after registering, patients see AUTH-13 and doctors AUTH-14. The email link opens AUTH-16a (verified, "Log in") or AUTH-16b (expired or used); "Send new link" sends a new email and shows AUTH-15, which has "Resend link".
- **D16 Onboarding:** none. First login goes straight to the dashboard.

### Decisions for F1 and the Auth emails, 5 Dec 2026 (decided by Ayan)
- **F1 is built by Ayan** (D14 gave it to Muhammad Yahya; the rest of D14 is unchanged).
- **Landing after login:** F1 builds the app frame (sidebar with the Phase 1 items of PAT-03, DOC-03 and ADM-02, top bar, user card with log out). Each dashboard shows only its header until F7.
- **Unverified email at login** (no board): the login alert in the AUTH-02 style with "Verify your email first. Check your inbox."
- **D15 Email sender:** Gmail SMTP from a team Gmail account with an app password; sender name "ADDS".
- **Logo in emails:** a public Storage bucket `brand` that holds only the logo PNG (email clients block SVG and inline images). The `mri-scans` bucket stays private.
- **Auth email templates** (NTF-28 layout: "Verify your email" and the password reset) live in the repository and are applied, with the SMTP settings, by a script through the Supabase Management API (`SUPABASE_ACCESS_TOKEN` in `backend/.env`).
- **AUTH-06:** only Supabase's own sign-in rate limit; no app lockout. The board text "Too many attempts. Try in 15 min." stays.
- **Two lines added under the email button:** a plain link for when the button does not work, and "If you did not ask for this, you can ignore this email."

### Decisions for F0, 5 Dec 2026 (decided by Ayan)
- **D13 Display IDs:** designed formats with a counter per type: `P-` patient, `D-` doctor, `ADM-` admin, `A-` scan, `SC-` screening, `AP-` appointment (for example `P-1042`). `user_id` stays the Supabase Auth UUID.
- **D14 Who builds what:** the suggested split in `PHASE-1-PLAN.md`. Muhammad Yahya: F1 to F4, F7, F8. Ayan: F5, F6, F9 to F13. Both: F0, F14 to F16.
- **Token check:** FastAPI verifies Supabase access tokens with the project's public signing keys (JWKS at `<SUPABASE_URL>/auth/v1/.well-known/jwks.json`). No JWT secret is stored; `SUPABASE_JWT_SECRET` is not in `.env.example`.
- **ScreeningEngine SCORES ScreeningQuestion (ERD 5.4):** represented by an `engine_id` foreign key on `screening_question`, like the other relationships.
- **Libraries:** backend `fastapi`, `uvicorn`, `sqlalchemy`, `alembic`, `psycopg[binary]`, `pydantic-settings`, `pyjwt[crypto]`, `httpx` (Pillow comes with F9); frontend `react`, `react-dom`, `react-router-dom`, `@supabase/supabase-js`, `vite`, `@vitejs/plugin-react`.
- **Data model:** the points in "How Claude Code plans to apply these decisions" below are confirmed (one table per ERD entity, the foreign keys listed, the `account_status` values).
- **Migrations:** one Alembic migration file per table (`0001_create_app_user.py` to `0010_create_appointment.py`), not one combined file.
- **No row level security** on the project's tables. Note from Claude Code: Supabase's public REST API can reach tables in the `public` schema with the anon key that ships in the frontend; without RLS, anyone with that key could read or change them directly. Fine for development with no real data; to be closed before deployment (open question in `PROGRESS.md`).

### Team decisions, 4 and 5 Dec 2026
Decided by the team on 4 Dec 2026 while rebuilding this kit. They replace the earlier decisions where they differ.

**Name**
- **Project and documents: ADDUDL** (Alzheimer's Disease Detection Using Deep Learning). The repository, kit, docs and reference files use ADDUDL.
- **Web app: ADDS.** Everything users see says ADDS: the logo wordmark "adds", page titles, emails, legal pages, the "© 2026 ADDS" footer. This replaces the 30 Nov decision "ADDS everywhere".
- The SRDS keeps its text (it says ADDS); it is filed as `docs/reference/ADDUDL-SRDS_V1.pdf`.

**Design**
- **Natural Sage** replaces Iris and jade: the design canvas "ADDS · All screens · Natural Sage" is the final design (palette, layout and every screen). Font: Plus Jakarta Sans.
- **Logo:** the brain mark, recoloured to sage (forest tile, white brain, sage signal dot), wordmark "adds". It replaces the half-disc mark the sage canvas still shows.

**Phases by module** (full list: `docs/MODULES.md`)
- **Phase 1 (7th semester): modules 1, 2, 3, 4 and 11** (User Authentication and Profile; Appointment Management; AI-Based Cognitive Screening / Expert System; MRI Upload and Validation; Database and Cloud Storage).
- **Phase 2 (8th semester): modules 5 to 10** (MRI Preprocessing; Alzheimer's Disease Classification; Prediction and Confidence; Explainable AI; Doctor Consultation; Medical Report and Feedback) and the rest of module 11 (assessment history).
- The user asked Claude to choose what else goes with modules 1 to 4: Claude kept the **public website, global states, doctor "my patients" and the admin dashboard** in Phase 1 (modules 1 to 4 need them), and moved **feedback** (module 10) and **admin statistics, activity log and settings** to the 8th semester.
- **Screening stays rule-based in Phase 1**; the LLM explanation comes in the 8th (30 Nov decision; the user did not change it on 4 Dec).

### Team decisions, 30 Nov 2026 (still in force unless replaced above)
Decided by the team.

**Project and scope**
- **Phase 1 has no AI.** Login and sign up are the foundation.
- **8th semester:** MRI preprocessing, classification (2D), confidence, Grad-CAM, the LLM screening explanation, doctor case review, LLM-drafted reports with PDF download, assessment history.
- **The SRDS stays unchanged.** The class labels stay CN, EMCI, LMCI, MCI. Nothing in this file needs an SRDS change.

**Stack**
- Frontend: React with JavaScript (not TypeScript), Vite, React Router, plain CSS on the design tokens. No Tailwind, CSS frameworks, CSS-in-JS, Sass or UI component libraries.
- Backend: Python, FastAPI, SQLAlchemy, Alembic, Pydantic.
- Database, auth and file storage: Supabase (hosted PostgreSQL, Supabase Auth, private Storage bucket).
- **Auth:** Supabase Auth handles sign up, sign in, email verification and password reset. All data goes through FastAPI, which verifies the Supabase token and checks role, status and ownership (SRDS 3.3.4.2.1: no direct browser access to the database). The ERD's `passwordHash` is kept by Supabase Auth, not in our tables.
- Deployment is decided later (likely Vercel for the frontend and Render for the backend).
- No Docker or containers.

**Data model: strictly the ERD**
- Only the ERD's entities and attributes, plus foreign keys for its relationships. No extra tables or implementation columns.
- Where a board needs data the ERD does not have, that part of the board is left out (`docs/SCREENS.md` notes each case). Examples in the sage boards: city, hospital, doctor phone, experience, languages, fee, appointment "type", scan "type", screening "duration", verification date, rejection and block reasons, "Deactivated" status, licence documents.
- **Doctor availability (DOC-08) is not built.** Booking uses **fixed clinic hours** for every verified doctor (values: D4).
- **No in-app notifications or notification settings.** Toasts are built. Only the Supabase Auth emails (verification, reset) are sent.

**Features**
- **Screening questionnaire is fixed**, seeded into the database. The admin "Questionnaire management" screen (ADM-19) is not built.
- **Screening evaluation is rule-based** in Phase 1. The rules compute the score and risk level; the LLM (8th) never decides them.
- **Appointments:** patients book with a specific doctor; doctors confirm ("Accept"); patients cancel and reschedule (D5). **No decline** (the SRDS has no reject), no "completed" state and no doctor cancel, following state machine 5.5.
- **Email verification on sign up is in Phase 1.**
- **Not built at all:** ADM-19 questionnaire management, ADM-06 licence document, DOC-08 availability, notification screens, PAT-55 privacy and data, scan deletion.

**MRI and dataset** (full note: `docs/DATASET.md`)
- 2D MRI slices; Grad-CAM for explainability (8th semester).
- **Option B is the current default:** the Kaggle Multi-Stage Alzheimer's MRI dataset (AD, MCI, EMCI, LMCI; no CN), with the screening questionnaire deciding CN. Option A (a single-source dataset with CN, such as ADNI) replaces it if access comes through.
- **Upload gate, built in Phase 1:** both patients and doctors can upload an MRI, but only for a patient whose latest screening has `mri_recommended = true`. Enforced in the backend, behind `MRI_UPLOAD_REQUIRES_FLAGGED_SCREENING=true` so Option A can turn it off. State machine 5.5 draws the same step: cognitive screening → "MRI recommended" → MRI acquisition.

**Team workflow**
- **Developers and presenters (5 Dec 2026):** Ayan and Muhammad Yahya develop the project; Syeda Ishwah Zahra and Zainab Shehzadi are the presenting team named on the SRDS. Git commits, `PROGRESS.md` entries and the work split (D14) use the developers' names so there is no confusion while developing.
- The two developers (Ayan and Muhammad Yahya) work one at a time. Each pulls before starting and commits when satisfied, with `PROGRESS.md` updated in the same commit.
- Commit messages are one short, clean line. No co-author, "generated with" or AI lines.
- Claude Code never pushes, opens a pull request or merges without asking in the terminal first.
- **Testing:** Claude Code verifies everything itself (Playwright screenshots against the PNGs, plus API checks including access-denied cases). The user is never given test steps. No test files, folders, fixtures, scripts or test dependencies in the repository.

### Moved out of Phase 1 on 4 Dec 2026
D6 (activity log from existing records), D7 (read-only settings) and D8 (feedback "New / Reviewed" from `viewed_by`) were for features now in the 8th semester. Their earlier answers stay as the starting point then: D6 and D7 as decided on 30 Nov; D8 is still open (recommendation: `viewed_by`, set by "Mark reviewed").

### How Claude Code plans to apply these decisions
These follow from the decisions above, but the user has not confirmed them separately. Mention them when the feature is built.
- One table per ERD entity: `app_user`, plus `patient`, `doctor` and `admin`, each with a `user_id` foreign key to `app_user` for the "is a" hierarchy.
- `doctor.verified_by` represents "Admin VERIFIES Doctor"; `cognitive_screening.engine_id` represents "ScreeningEngine EVALUATES CognitiveScreening"; `mri_scan.uploaded_by` stores the uploading user (the ERD's `uploadedBy` attribute).
- `account_status` values: `ACTIVE`, `PENDING`, `REJECTED`, `BLOCKED`. Doctors start `PENDING`; approve makes them `ACTIVE`, reject makes them `REJECTED`. Blocking also ends the user's Supabase sessions.
- Session: sign out after 30 idle minutes with a warning 2 minutes before (ERR-19 shows the countdown), as designed.
- Navigation items for 8th-semester and not-built features are hidden, not shown disabled.
- The admin dashboard's "Scans per month" chart counts uploaded scans in Phase 1.

## SRDS changes

None. The team keeps the SRDS unchanged; every decision above fits it. If a feature would lose functionality without an SRDS change, Claude Code stops and asks, and explains the smallest change that would cover it.

Points to mention in the final report (not SRDS changes):
- The project is called ADDUDL; the app and the SRDS say ADDS.
- The design moved to Natural Sage and the logo to the brain mark; SRDS figures 3.14 to 3.24 show the earlier iris and jade mock-ups and half-disc mark (3.14 still says "iris and jade").
- Under dataset Option B, CN comes from the screening questionnaire, not the MRI model, and AD may appear (D12). See `docs/DATASET.md`.
