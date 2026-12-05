"""Public registration routes (UC-02, SFR-001). Login itself goes through Supabase Auth (F1)."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models import AppUser
from app.schemas.register import DoctorRegisterIn, PatientRegisterIn, RegisterOut
from app.services import registration_service

router = APIRouter(prefix="/auth/register", tags=["auth"])


@router.post("/patient", response_model=RegisterOut, status_code=201)
def register_patient(details: PatientRegisterIn, db: Session = Depends(get_db)) -> AppUser:
    return registration_service.register_patient(db, details)


@router.post("/doctor", response_model=RegisterOut, status_code=201)
def register_doctor(details: DoctorRegisterIn, db: Session = Depends(get_db)) -> AppUser:
    return registration_service.register_doctor(db, details)
