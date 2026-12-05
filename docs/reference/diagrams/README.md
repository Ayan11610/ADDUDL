# SRDS V1 diagrams

Every figure in `../ADDUDL-SRDS_V1.pdf`, extracted at the resolution it was embedded in the PDF, so it can be opened directly. Each file was checked on 4 Dec 2026 against the PDF: all 43 match the embedded images pixel for pixel and sit on the right figure. The PDF is still the source of truth. "Page" is the number printed on the SRDS page (the PDF viewer shows it 3 pages later). The SRDS calls the system ADDS, the app's name.

Figures 3.14 to 3.24 are the old iris and jade UI mock-ups with the earlier half-disc logo; they are superseded by `docs/design/screens/` (Natural Sage, brain logo). They still describe what each screen must do (for example 3.20: the scan list has search, filters and paging).

"Module" is the project module (`docs/MODULES.md`). "Phase 1" says what the 7th semester builds; notes in brackets say where a team decision (`docs/DECISIONS.md`) narrows the diagram.

| File | Figure | Page | Module | Phase 1 |
| --- | --- | --- | --- | --- |
| `fig-2.1-system-design.png` | 2.1 System design | 3 | All | Overview |
| `fig-3.1-use-case-system.png` | 3.1 Use case diagram of the system | 11 | All | Partly (UC-01 to UC-07) |
| `fig-3.2-use-case-login.png` | 3.2 UC-01 Login account | 12 | 1 | Yes |
| `fig-3.3-use-case-register.png` | 3.3 UC-02 Register account | 13 | 1 | Yes |
| `fig-3.4-use-case-manage-profile.png` | 3.4 UC-03 Manage profile | 14 | 1 | Yes |
| `fig-3.5-use-case-manage-users.png` | 3.5 UC-04 Manage users | 15 | 1 | Yes |
| `fig-3.6-use-case-take-screening-test.png` | 3.6 UC-05 Take screening test | 16 | 3 | Yes (rule-based evaluation; LLM explanation 8th) |
| `fig-3.7-use-case-manage-appointments.png` | 3.7 UC-06 Manage appointments | 17 | 2 | Yes (fixed clinic hours) |
| `fig-3.8-use-case-manage-mri-scans.png` | 3.8 UC-07 Manage MRI scans | 18 | 4 | Yes (upload gated on a flagged screening, `docs/DATASET.md`) |
| `fig-3.9-use-case-perform-mri-analysis.png` | 3.9 UC-08 Perform MRI analysis | 19 | 5 to 8 | 8th |
| `fig-3.10-use-case-review-patient-case.png` | 3.10 UC-09 Review patient case | 20 | 9 | 8th |
| `fig-3.11-use-case-manage-reports.png` | 3.11 UC-10 Manage reports | 21 | 10 | 8th |
| `fig-3.12-use-case-manage-feedback.png` | 3.12 UC-11 Manage feedback | 23 | 10 | 8th |
| `fig-3.13-use-case-view-assessment-history.png` | 3.13 UC-12 View assessment history | 24 | 11 | 8th |
| `fig-3.14-ui-color-scheme.png` | 3.14 Colour scheme and branding | 25 | – | Superseded by Natural Sage (`docs/design/`) |
| `fig-3.15-ui-landing-page.png` | 3.15 Landing page | 26 | Site | Superseded by `Main` |
| `fig-3.16-ui-for-doctors.png` | 3.16 For doctors page | 27 | Site | Superseded by `pub-ForDoctors` |
| `fig-3.17-ui-find-a-doctor.png` | 3.17 Find a doctor page | 28 | 2 | Superseded by `pub-FindDoctor` |
| `fig-3.18-ui-cookie-banner.png` | 3.18 Cookie consent banner | 28 | Site | Superseded by `pub-Cookies` |
| `fig-3.19-ui-login.png` | 3.19 Login page | 29 | 1 | Superseded by `auth-Login` (no role selector there: the system identifies the role) |
| `fig-3.20-ui-mri-scans.png` | 3.20 MRI scans page | 29 | 4 | Superseded by `pat-Scans` |
| `fig-3.21-ui-empty-mri-scans.png` | 3.21 Empty state, no MRI scans | 30 | 4 | Superseded by `pat-ScansEmpty` |
| `fig-3.22-ui-empty-appointments.png` | 3.22 Empty state, no appointments | 30 | 2 | Superseded by `pat-AppointmentsEmpty` |
| `fig-3.23-ui-404.png` | 3.23 Page not found | 30 | All | Superseded by `err-404` |
| `fig-3.24-ui-403.png` | 3.24 Access denied | 31 | All | Superseded by `err-403` |
| `fig-5.1-package-diagram.png` | 5.1 Package diagram | 37 | All | Structure |
| `fig-5.2-deployment-diagram.png` | 5.2 Deployment diagram | 38 | 11 | Structure |
| `fig-5.3-class-diagram.png` | 5.3 Class diagram | 39 | All | Yes (classes of modules 1 to 4) |
| `fig-5.4-erd.png` | 5.4 Entity relationship diagram | 40 | 11 | Yes (entities of modules 1 to 4) |
| `fig-5.4.1-sequence-login.png` | 5.4.1 Sequence: login account | 41 | 1 | Yes |
| `fig-5.4.2-sequence-register.png` | 5.4.2 Sequence: register account | 42 | 1 | Yes |
| `fig-5.4.3-sequence-manage-profile.png` | 5.4.3 Sequence: manage profile | 43 | 1 | Yes |
| `fig-5.4.4-sequence-manage-users.png` | 5.4.4 Sequence: manage users | 44 | 1 | Yes |
| `fig-5.4.5-sequence-take-screening-test.png` | 5.4.5 Sequence: take screening test | 45 | 3 | Yes |
| `fig-5.4.6-sequence-manage-appointments.png` | 5.4.6 Sequence: manage appointments | 46 | 2 | Yes |
| `fig-5.4.7-sequence-manage-mri-scans.png` | 5.4.7 Sequence: manage MRI scans | 47 | 4 | Yes (upload, validate, store, view) |
| `fig-5.4.8-sequence-perform-mri-analysis.png` | 5.4.8 Sequence: perform MRI analysis | 48 | 5 to 8 | 8th |
| `fig-5.4.9-sequence-review-patient-case.png` | 5.4.9 Sequence: review patient case | 49 | 9 | 8th |
| `fig-5.4.10-sequence-manage-reports.png` | 5.4.10 Sequence: manage reports | 50 | 10 | 8th |
| `fig-5.4.11-sequence-manage-feedback.png` | 5.4.11 Sequence: manage feedback | 51 | 10 | 8th |
| `fig-5.4.12-sequence-view-assessment-history.png` | 5.4.12 Sequence: view assessment history | 52 | 11 | 8th |
| `fig-5.5-state-machine.png` | 5.5 State machine diagram | 53 | All | Partly (login, cognitive screening, MRI acquisition, appointment handling, admin panel: verifying doctors and managing users) |
| `fig-5.6-activity-diagram.png` | 5.6 Activity diagram | 54 | All | Partly |

## Facts Claude Code must keep from these diagrams

- **Entities (ERD 5.4):** User (userId, fullName, email, passwordHash, role, accountStatus, createdAt) is-a Patient (patientId, age, gender, contactNo, medicalHistory), Doctor (doctorId, specialization, licenseNo, isVerified) and Admin (adminId, accessLevel). Questionnaire (questionnaireId, title, version, totalQuestions), ScreeningQuestion (questionId, questionnaireId, domain, questionText, options, weight), ScreeningEngine (engineId, ruleSetVersion, thresholdScore), CognitiveScreening (screeningId, patientId, questionnaireId, responses, totalScore, riskLevel, mriRecommended, screenedAt), MRIScan (scanId, patientId, uploadedBy, filePath, fileFormat, fileSize, scanStatus, uploadedAt), Appointment (appointmentId, patientId, doctorId, appointmentDate, timeSlot, reason, status). 8th semester: Feedback, MRIPreprocessor, ClassificationModel, Prediction, ExplainabilityMap, Consultation, MedicalReport.
- **Relationships (ERD 5.4):** Patient TAKES CognitiveScreening (1 to 0..*); CognitiveScreening BASED ON Questionnaire; Questionnaire CONTAINS ScreeningQuestion (1 to 1..*); ScreeningEngine EVALUATES CognitiveScreening and SCORES ScreeningQuestion; Patient UPLOADS MRIScan (1 to 0..*); Patient BOOKS Appointment; Doctor MANAGES Appointment; Admin VERIFIES Doctor (1 to 0..*). 8th: Patient GIVES Feedback; Admin VIEWS Feedback; and the AI, consultation and report relationships.
- **Appointment states (5.5):** requested → pending confirmation (slot available) or slot unavailable (back to requested); pending → confirmed or cancelled. No "completed", "declined" or "rescheduled" state.
- **MRI acquisition (5.5, 5.4.7):** upload → scan validation → scan stored (linked to patient) or upload rejected (re-upload). A rejected upload is not stored. Entry from cognitive screening is labelled "MRI recommended" (the upload gate).
- **Cognitive screening (5.5, 5.4.5):** questionnaire displayed → responses submitted → incomplete (back) or evaluated → score computed → risk level determined → result saved.
- **Login (5.4.1, 5.5):** invalid credentials loop; valid → role identified → patient/doctor dashboard or admin panel; pending or blocked → access denied; reset password sends a link; logout or session timeout ends the session.
