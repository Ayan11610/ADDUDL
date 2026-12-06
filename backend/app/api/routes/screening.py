"""Screening routes (UC-05, SFR-004, SFR-005; use case 3.6): only patients take the screening and
read their own history; a doctor may open a screening of their own patient (D11)."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.db.session import get_db
from app.models import AppUser
from app.schemas.screening import DetailOut, HistoryRow, QuestionnaireOut, ResultOut, SubmitIn
from app.services import screening_service

router = APIRouter(prefix="/screening", tags=["screening"])


@router.get("/questionnaire", response_model=QuestionnaireOut)
def questionnaire(_: AppUser = Depends(require_role("PATIENT")), db: Session = Depends(get_db)):
    return screening_service.get_questionnaire(db)


@router.post("/submit", response_model=ResultOut)
def submit(body: SubmitIn, user: AppUser = Depends(require_role("PATIENT")), db: Session = Depends(get_db)):
    return screening_service.submit(db, user, body)


@router.get("/history", response_model=list[HistoryRow])
def history(user: AppUser = Depends(require_role("PATIENT")), db: Session = Depends(get_db)):
    return screening_service.history(db, user)


@router.get("/{screening_id}", response_model=DetailOut)
def detail(
    screening_id: str,
    user: AppUser = Depends(require_role("PATIENT", "DOCTOR")),
    db: Session = Depends(get_db),
):
    return screening_service.detail(db, user, screening_id)
