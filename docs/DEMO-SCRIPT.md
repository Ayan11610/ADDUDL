# ADDS demo script (Phase 1 evaluation)

One run through the four Phase 1 modules and the Phase 1 part of module 11, in the order of the activity diagram (fig 5.6). It takes about 10 minutes. Each step names the module, the use case and the figures the examiners may compare it with.

## Before the evaluation

Run these once, from `backend/`, against the Supabase project used for the demo:

1. `python -m alembic upgrade head`: the tables, and the migration that closes the tables to Supabase's public API (0011).
2. `python -m app.scripts.setup_storage`: the private `mri-scans` bucket.
3. `python -m app.scripts.seed_questionnaire`: the screening questions and rules.
4. `python -m app.scripts.seed_admin`: the admin, from `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`.
5. `python -m app.scripts.seed_demo`: the demo accounts below, with `DEMO_PASSWORD` from `.env`. To start again, run `python -m app.scripts.seed_demo --remove` first.
6. Log in as **Ahmed Raza** and upload two real brain MRI images (JPG or PNG) from the dataset under MRI scans → Upload MRI. Never commit them.
7. Have a real email inbox ready for the live registration in step 2. Keep a second browser (or a private window) open for the doctor.

Appointments are seeded on the next clinic days, so seed within a few days of the evaluation (`--remove`, then seed again).

| Account | Role | State after seeding |
| --- | --- | --- |
| Admin (from `.env`) | Admin | Active |
| Dr. Sana Malik, `demo.sana.malik@example.com` | Doctor | Verified; has appointments with all three patients |
| Dr. Usman Ali, `demo.usman.ali@example.com` | Doctor | Pending: the admin approves him in step 1 |
| Dr. Hina Khan, `demo.hina.khan@example.com` | Doctor | Rejected: login shows "Application not approved" |
| Ahmed Raza, `demo.ahmed.raza@example.com` | Patient | Screening HIGH (MRI recommended); appointment CONFIRMED; the two uploaded scans |
| Nasreen Akhtar, `demo.nasreen.akhtar@example.com` | Patient | Screening HIGH; appointment PENDING |
| Tariq Mehmood, `demo.tariq.mehmood@example.com` | Patient | Screening LOW (no MRI); appointment CANCELLED |

All demo accounts use `DEMO_PASSWORD`.

## The run

**1. Admin verifies a doctor (module 1; UC-03; sequence 5.4.4; state machine 5.5)**
Open `/admin/login` and log in as the admin. The dashboard shows the pending application. Open **Verifications**, choose **Review** on **Dr. Usman Ali**, choose **Approve** and confirm. He moves to the history tab as Approved. Point out that Dr. Hina Khan is Rejected, and that **Users** can block and activate accounts.

**2. A patient registers and screens (modules 1 and 3; UC-02, UC-05; sequences 5.4.2, 5.4.5)**
On the landing page choose **Get started** → Patient. Register with the real email, open the verification email, then log in. Under **Screening** choose **Start screening** and answer as a patient with memory changes: AD8 changes, words not recalled, clock wrong. Submit. The result shows a **High** risk level and **MRI recommended**. Show that the result is in **History**.

**3. The patient uploads an MRI (module 4; UC-07; sequence 5.4.7)**
Open **MRI scans** → **Upload MRI** and choose a JPG or PNG brain MRI. Show the validation: a PDF or an over-size file is refused with its message. The accepted scan appears in the list and opens in the viewer. Then log in as **Tariq Mehmood** (LOW screening) and show that the upload is gated: his latest screening did not recommend an MRI (docs/DATASET.md, Option B).

**4. The patient books a doctor (module 2; UC-06; sequence 5.4.6)**
As the new patient, open **Appointments** → **Book appointment**, choose **Book** on **Dr. Sana Malik**, a day and a free time, add a reason and confirm. The appointment shows as **Requested** (PENDING). The same doctors are listed on the public **Find a doctor** page without logging in.

**5. The doctor confirms and opens the patient's scans (modules 2 and 4; UC-06, UC-08; state machine 5.5)**
In the second browser, log in as **Dr. Sana Malik**. Under **Appointments** the new request is listed: choose **Accept** (PENDING → CONFIRMED). Open **Patients**, open the new patient, and show the latest screening and the **Scans** tab. Open the scan in the viewer. Also open **Ahmed Raza** for a patient with two scans.

**6. The data is stored and the bucket is private (module 11)**
In the Supabase dashboard, open the Table Editor and show the new rows in `app_user`, `patient`, `cognitive_screening`, `mri_scan` and `appointment`, with the ERD's attribute names. Open Storage: the `mri-scans` bucket is private. Copying an object's public URL into the browser fails, so images are only served through the backend after the ownership check.

## Points to make

- There is no AI in Phase 1. The landing page's prediction card and the "Example output" are static examples; classification, Grad-CAM and reports are the 8th semester (modules 5 to 10).
- Appointments only move between PENDING, CONFIRMED and CANCELLED (state machine 5.5).
- Every rule is enforced by the backend (role, account status, ownership, verified doctor, upload gate). The browser uses Supabase only to sign in.
