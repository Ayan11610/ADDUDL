"""MRI upload routes (UC-07, SFR-006; use case 3.8): patients upload for themselves, doctors for
their own patients (D11). Admins have no upload. The file is read at most one byte past the limit;
an oversized file is refused with its real size (UploadFile.size) without reading the rest."""
from fastapi import APIRouter, Depends, File, Form, UploadFile
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.db.session import get_db
from app.models import AppUser
from app.schemas.scans import GateOut, PatientChoice, UploadOut
from app.services import scan_service
from app.services.scan_validation import MAX_BYTES

router = APIRouter(prefix="/scans", tags=["scans"])


@router.get("/upload-gate", response_model=GateOut)
def upload_gate(
    patient_id: str | None = None,
    user: AppUser = Depends(require_role("PATIENT", "DOCTOR")),
    db: Session = Depends(get_db),
):
    return scan_service.gate_for(db, user, patient_id)


@router.get("/upload-patients", response_model=list[PatientChoice])
def upload_patients(user: AppUser = Depends(require_role("DOCTOR")), db: Session = Depends(get_db)):
    return scan_service.upload_patients(db, user)


@router.post("", response_model=UploadOut, status_code=201)
async def upload(
    file: UploadFile = File(...),
    patient_id: str | None = Form(None),
    user: AppUser = Depends(require_role("PATIENT", "DOCTOR")),
    db: Session = Depends(get_db),
):
    data = await file.read(MAX_BYTES + 1)
    size = max(file.size or 0, len(data))
    return scan_service.upload(db, user, patient_id, data, file.filename or "", size)
