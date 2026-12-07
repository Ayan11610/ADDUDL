"""Appointments (UC-06, SFR-012; use case 3.7, sequence 5.4.6). Patients book, cancel and reschedule
(D5); doctors confirm. Both see their own list and the detail of their own appointments."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.db.session import get_db
from app.models import AppUser
from app.schemas.appointments import AppointmentDetail, AppointmentRow, RescheduleIn
from app.schemas.booking import BookedOut, BookIn
from app.services import appointment_service
from app.services.booking import booking_service, status_service

router = APIRouter(prefix="/appointments", tags=["appointments"])


@router.get("", response_model=list[AppointmentRow])
def my_appointments(user: AppUser = Depends(require_role("PATIENT", "DOCTOR")), db: Session = Depends(get_db)):
    return appointment_service.list_appointments(db, user)


@router.post("", response_model=BookedOut, status_code=201)
def book_appointment(booking: BookIn, user: AppUser = Depends(require_role("PATIENT")), db: Session = Depends(get_db)):
    return booking_service.book(db, user, booking)


@router.get("/{appointment_id}", response_model=AppointmentDetail)
def appointment_detail(
    appointment_id: str, user: AppUser = Depends(require_role("PATIENT", "DOCTOR")), db: Session = Depends(get_db)
):
    return appointment_service.detail(db, user, appointment_id)


@router.post("/{appointment_id}/confirm", status_code=204)
def confirm_appointment(appointment_id: str, user: AppUser = Depends(require_role("DOCTOR")), db: Session = Depends(get_db)):
    status_service.confirm(db, user, appointment_id)


@router.post("/{appointment_id}/cancel", status_code=204)
def cancel_appointment(appointment_id: str, user: AppUser = Depends(require_role("PATIENT")), db: Session = Depends(get_db)):
    status_service.cancel(db, user, appointment_id)


@router.post("/{appointment_id}/reschedule", response_model=BookedOut, status_code=201)
def reschedule_appointment(
    appointment_id: str,
    body: RescheduleIn,
    user: AppUser = Depends(require_role("PATIENT")),
    db: Session = Depends(get_db),
):
    return status_service.reschedule(db, user, appointment_id, body)
