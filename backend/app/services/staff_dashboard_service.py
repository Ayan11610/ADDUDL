"""Doctor dashboard (DOC-01) and admin dashboard (ADM-01), Phase 1 parts (SRDS 2.4, SFR-020).
Doctor: today's PENDING and CONFIRMED appointments and their patients, a patient being anyone with a
CONFIRMED appointment with this doctor (D11, decided 5 Dec 2026). Admin: patients and doctors,
approved doctors, pending verifications, scans uploaded in each of the last six months."""
from datetime import date, timedelta

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Appointment, AppUser, Doctor, MRIScan, Patient
from app.schemas.dashboard import (
    AdminDashboardOut,
    AppointmentRow,
    DoctorDashboardOut,
    MonthCount,
    PendingDoctorRow,
)
from app.services import clock

CHART_MONTHS = 6
PENDING_ROWS = 3


def doctor_dashboard(db: Session, user: AppUser) -> DoctorDashboardOut:
    doctor_id = db.scalar(select(Doctor.doctor_id).where(Doctor.user_id == user.user_id))
    today = db.execute(
        select(Appointment, AppUser.full_name)
        .join(Patient, Patient.patient_id == Appointment.patient_id)
        .join(AppUser, AppUser.user_id == Patient.user_id)
        .where(
            Appointment.doctor_id == doctor_id,
            Appointment.appointment_date == clock.today(),
            Appointment.status.in_(("PENDING", "CONFIRMED")),
        )
        .order_by(Appointment.time_slot)
    ).all()
    patients = db.scalar(
        select(func.count(func.distinct(Appointment.patient_id))).where(
            Appointment.doctor_id == doctor_id, Appointment.status == "CONFIRMED"
        )
    )
    rows = [
        AppointmentRow(
            appointment_id=a.appointment_id, name=name, appointment_date=a.appointment_date,
            time_slot=a.time_slot, status=a.status,
        )
        for a, name in today
    ]
    return DoctorDashboardOut(todays_appointments=len(rows), patients=patients, today=rows)


def _month_starts(today: date) -> list[date]:
    first = today.replace(day=1)
    months = []
    for _ in range(CHART_MONTHS):
        months.append(first)
        first = (first - timedelta(days=1)).replace(day=1)
    return months[::-1]


def _scans_per_month(db: Session) -> list[MonthCount]:
    months = _month_starts(clock.today())
    month = func.date_trunc("month", func.timezone("Asia/Karachi", MRIScan.uploaded_at))
    counts = dict(
        db.execute(
            select(func.date(month), func.count()).where(func.date(month) >= months[0]).group_by(month)
        ).all()
    )
    return [MonthCount(month=start, scans=counts.get(start, 0)) for start in months]


def admin_dashboard(db: Session) -> AdminDashboardOut:
    people = AppUser.role.in_(("PATIENT", "DOCTOR"))
    week_ago = clock.now() - timedelta(days=7)
    pending = db.execute(
        select(Doctor.doctor_id, AppUser.full_name, Doctor.specialization)
        .join(AppUser, AppUser.user_id == Doctor.user_id)
        .where(AppUser.account_status == "PENDING")
        .order_by(AppUser.created_at)
    ).all()
    return AdminDashboardOut(
        users=db.scalar(select(func.count()).where(people)),
        users_this_week=db.scalar(select(func.count()).where(people, AppUser.created_at >= week_ago)),
        doctors=db.scalar(select(func.count()).where(Doctor.is_verified.is_(True))),
        pending_verifications=len(pending),
        scans_per_month=_scans_per_month(db),
        pending=[
            PendingDoctorRow(doctor_id=d, full_name=n, specialization=s) for d, n, s in pending[:PENDING_ROWS]
        ],
    )
