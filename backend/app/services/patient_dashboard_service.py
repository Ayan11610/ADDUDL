"""Patient dashboard (PAT-01, new user PAT-02; SRDS 2.4). Built from the patient's own screenings,
scans and appointments only. PAT-02 shows while none of the three exists (decided 5 Dec 2026).
Upcoming = PENDING or CONFIRMED from today on; Next visit = the first CONFIRMED one. Past CONFIRMED
appointments appear in Recent activity as consultations (no "completed" state, state machine 5.5)."""
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Appointment, AppUser, CognitiveScreening, Doctor, MRIScan, Patient
from app.schemas.dashboard import ActivityRow, AppointmentRow, PatientDashboardOut
from app.services import clock

UPCOMING_ROWS = 3
ACTIVITY_ROWS = 4


def _appointments(db: Session, patient_id: str):
    return db.execute(
        select(Appointment, AppUser.full_name)
        .join(Doctor, Doctor.doctor_id == Appointment.doctor_id)
        .join(AppUser, AppUser.user_id == Doctor.user_id)
        .where(Appointment.patient_id == patient_id)
        .order_by(Appointment.appointment_date, Appointment.time_slot)
    ).all()


def patient_dashboard(db: Session, user: AppUser) -> PatientDashboardOut:
    patient_id = db.scalar(select(Patient.patient_id).where(Patient.user_id == user.user_id))
    screenings = db.scalars(
        select(CognitiveScreening)
        .where(CognitiveScreening.patient_id == patient_id)
        .order_by(CognitiveScreening.screened_at.desc())
    ).all()
    scans = db.scalars(
        select(MRIScan).where(MRIScan.patient_id == patient_id).order_by(MRIScan.uploaded_at.desc())
    ).all()
    appointments = _appointments(db, patient_id)
    today = clock.today()

    upcoming = [
        AppointmentRow(
            appointment_id=a.appointment_id, name=name, appointment_date=a.appointment_date,
            time_slot=a.time_slot, status=a.status,
        )
        for a, name in appointments
        if a.appointment_date >= today and a.status in ("PENDING", "CONFIRMED")
    ]
    activity = (
        [ActivityRow(kind="SCREENING", at=s.screened_at, risk_level=s.risk_level) for s in screenings]
        + [ActivityRow(kind="SCAN", at=s.uploaded_at) for s in scans]
        + [
            ActivityRow(kind="CONSULTATION", at=a.appointment_date)
            for a, _ in appointments
            if a.appointment_date < today and a.status == "CONFIRMED"
        ]
    )
    activity.sort(key=lambda row: clock.day_of(row.at), reverse=True)

    return PatientDashboardOut(
        is_new=not (screenings or scans or appointments),
        screening_done=bool(screenings),
        scan_uploaded=bool(scans),
        latest_risk_level=screenings[0].risk_level if screenings else None,
        next_visit=next((row.appointment_date for row in upcoming if row.status == "CONFIRMED"), None),
        upcoming=upcoming[:UPCOMING_ROWS],
        activity=activity[:ACTIVITY_ROWS],
    )
