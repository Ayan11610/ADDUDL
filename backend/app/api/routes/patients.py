"""A doctor's patients (SRDS 2.4, SFR-022; DOC-10, DOC-12). Doctors only, and only their own
patients (D11)."""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.db.session import get_db
from app.models import AppUser
from app.schemas.patients import PatientPageOut, PatientProfileOut
from app.services import patient_record_service

router = APIRouter(prefix="/patients", tags=["patients"])


@router.get("", response_model=PatientPageOut)
def my_patients(
    q: str = "",
    page: int = Query(1, ge=1),
    user: AppUser = Depends(require_role("DOCTOR")),
    db: Session = Depends(get_db),
):
    return patient_record_service.my_patients(db, user, q, page)


@router.get("/{patient_id}", response_model=PatientProfileOut)
def patient_profile(patient_id: str, user: AppUser = Depends(require_role("DOCTOR")), db: Session = Depends(get_db)):
    return patient_record_service.patient_profile(db, user, patient_id)
