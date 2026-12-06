"""Find a doctor (UC-06, PAT-32, PAT-33). The list is open without login, for the public Find a
doctor page (PUB-06, built with the public site in F14); the profile and slots are for patients."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.db.session import get_db
from app.models import AppUser
from app.schemas.booking import DayOut, DoctorCard, DoctorProfile
from app.services.booking import directory_service

router = APIRouter(prefix="/doctors", tags=["doctors"])


@router.get("", response_model=list[DoctorCard])
def list_doctors(q: str | None = None, specialization: str | None = None, db: Session = Depends(get_db)):
    return directory_service.list_doctors(db, q, specialization)


@router.get("/specializations", response_model=list[str])
def specializations(db: Session = Depends(get_db)):
    return directory_service.specializations(db)


@router.get("/{doctor_id}", response_model=DoctorProfile)
def doctor_profile(doctor_id: str, _: AppUser = Depends(require_role("PATIENT")), db: Session = Depends(get_db)):
    return directory_service.profile(db, doctor_id)


@router.get("/{doctor_id}/slots", response_model=list[DayOut])
def doctor_slots(doctor_id: str, _: AppUser = Depends(require_role("PATIENT")), db: Session = Depends(get_db)):
    return directory_service.doctor_slots(db, doctor_id)
