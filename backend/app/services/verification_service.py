"""Verify Doctor (UC-04, sequence 5.4.4): the admin lists applications, views one and decides.
verifyDoctor(doctorId) calls Doctor.updateVerification(status). State machine 5.5: a doctor starts
PENDING; approve makes them ACTIVE and verified, reject makes them REJECTED. Both store the deciding
admin in verified_by (decided 5 Dec 2026). A decision is final: a decided doctor cannot be decided again."""
from sqlalchemy import select
from sqlalchemy.orm import Session, aliased

from app.core.errors import ApiError
from app.models import Admin, AppUser, Doctor
from app.schemas.verification import ApplicationOut

# The tabs of ADM-03 / ADM-07 and the rows each one shows.
TABS = {
    "PENDING": AppUser.account_status == "PENDING",
    "APPROVED": Doctor.is_verified.is_(True),
    "REJECTED": AppUser.account_status == "REJECTED",
}

_decider = aliased(AppUser)


def _query():
    return (
        select(Doctor, AppUser, _decider.full_name)
        .join(AppUser, AppUser.user_id == Doctor.user_id)
        .outerjoin(Admin, Admin.admin_id == Doctor.verified_by)
        .outerjoin(_decider, _decider.user_id == Admin.user_id)
    )


def _to_out(doctor: Doctor, user: AppUser, decided_by: str | None) -> ApplicationOut:
    return ApplicationOut(
        doctor_id=doctor.doctor_id,
        full_name=user.full_name,
        email=user.email,
        specialization=doctor.specialization,
        license_no=doctor.license_no,
        created_at=user.created_at,
        account_status=user.account_status,
        is_verified=doctor.is_verified,
        decided_by=decided_by,
    )


def list_applications(db: Session, tab: str) -> list[ApplicationOut]:
    # Pending: oldest first, so the longest wait is reviewed first; history: newest first.
    order = AppUser.created_at.asc() if tab == "PENDING" else AppUser.created_at.desc()
    rows = db.execute(_query().where(TABS[tab]).order_by(order)).all()
    return [_to_out(*row) for row in rows]


def view_application(db: Session, doctor_id: str) -> ApplicationOut:
    row = db.execute(_query().where(Doctor.doctor_id == doctor_id)).first()
    if row is None:
        raise ApiError(404, "DOCTOR_NOT_FOUND", "This application does not exist.")
    return _to_out(*row)


def update_verification(doctor: Doctor, user: AppUser, approved: bool, admin_id: str) -> None:
    """Doctor.updateVerification(status) in class diagram 5.3."""
    doctor.is_verified = approved
    doctor.verified_by = admin_id
    user.account_status = "ACTIVE" if approved else "REJECTED"


def verify_doctor(db: Session, admin: AppUser, doctor_id: str, approved: bool) -> ApplicationOut:
    """Admin.verifyDoctor(doctorId): approve or reject a pending application."""
    row = db.execute(
        select(Doctor, AppUser)
        .join(AppUser, AppUser.user_id == Doctor.user_id)
        .where(Doctor.doctor_id == doctor_id)
        .with_for_update()
    ).first()
    if row is None:
        raise ApiError(404, "DOCTOR_NOT_FOUND", "This application does not exist.")
    doctor, user = row
    if user.account_status != "PENDING":
        raise ApiError(409, "ALREADY_DECIDED", "This application has already been decided.")
    admin_id = db.scalar(select(Admin.admin_id).where(Admin.user_id == admin.user_id))
    update_verification(doctor, user, approved, admin_id)
    db.commit()
    return view_application(db, doctor_id)
