"""Dashboard routes (SRDS 2.4, SFR-020): each role reads only its own landing page figures."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.db.session import get_db
from app.models import AppUser
from app.schemas.dashboard import AdminDashboardOut, DoctorDashboardOut, PatientDashboardOut
from app.services import patient_dashboard_service, staff_dashboard_service

router = APIRouter(tags=["dashboard"])


@router.get("/patient/dashboard", response_model=PatientDashboardOut)
def patient_dashboard(user: AppUser = Depends(require_role("PATIENT")), db: Session = Depends(get_db)):
    return patient_dashboard_service.patient_dashboard(db, user)


@router.get("/doctor/dashboard", response_model=DoctorDashboardOut)
def doctor_dashboard(user: AppUser = Depends(require_role("DOCTOR")), db: Session = Depends(get_db)):
    return staff_dashboard_service.doctor_dashboard(db, user)


@router.get("/admin/dashboard", response_model=AdminDashboardOut)
def admin_dashboard(_: AppUser = Depends(require_role("ADMIN")), db: Session = Depends(get_db)):
    return staff_dashboard_service.admin_dashboard(db)
