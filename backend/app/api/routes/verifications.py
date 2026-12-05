"""Admin doctor verification routes (UC-04 Verify Doctor, SFR-017, sequence 5.4.4). Admin only
(use case 3.5)."""
from typing import Literal

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.db.session import get_db
from app.models import AppUser
from app.schemas.verification import ApplicationOut
from app.services import verification_service

router = APIRouter(prefix="/admin", tags=["admin"])
_ADMIN = require_role("ADMIN")


@router.get("/verifications", response_model=list[ApplicationOut])
def list_verifications(
    status: Literal["PENDING", "APPROVED", "REJECTED"] = "PENDING",
    _: AppUser = Depends(_ADMIN),
    db: Session = Depends(get_db),
) -> list[ApplicationOut]:
    return verification_service.list_applications(db, status)


@router.get("/doctors/{doctor_id}", response_model=ApplicationOut)
def view_application(doctor_id: str, _: AppUser = Depends(_ADMIN), db: Session = Depends(get_db)) -> ApplicationOut:
    return verification_service.view_application(db, doctor_id)


@router.post("/doctors/{doctor_id}/verify", response_model=ApplicationOut)
def verify_doctor(doctor_id: str, admin: AppUser = Depends(_ADMIN), db: Session = Depends(get_db)) -> ApplicationOut:
    return verification_service.verify_doctor(db, admin, doctor_id, approved=True)


@router.post("/doctors/{doctor_id}/reject", response_model=ApplicationOut)
def reject_doctor(doctor_id: str, admin: AppUser = Depends(_ADMIN), db: Session = Depends(get_db)) -> ApplicationOut:
    return verification_service.verify_doctor(db, admin, doctor_id, approved=False)
