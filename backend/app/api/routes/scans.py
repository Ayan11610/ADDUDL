"""MRI scan routes (UC-07, SFR-006, SFR-008; use case 3.8): patients upload and view their own scans,
doctors those of their own patients (D11). Admins have no access. The file is read at most one byte past the limit;
an oversized file is refused with its real size (UploadFile.size) without reading the rest."""
from fastapi import APIRouter, Depends, File, Form, Response, UploadFile
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.db.session import get_db
from app.models import AppUser
from app.schemas.scans import GateOut, PatientChoice, ScanOut, UploadOut
from app.services import scan_read_service, scan_service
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


@router.get("", response_model=list[ScanOut])
def list_scans(
    patient_id: str | None = None,
    user: AppUser = Depends(require_role("PATIENT", "DOCTOR")),
    db: Session = Depends(get_db),
):
    return scan_read_service.list_scans(db, user, patient_id)


@router.get("/{scan_id}", response_model=ScanOut)
def scan_detail(scan_id: str, user: AppUser = Depends(require_role("PATIENT", "DOCTOR")), db: Session = Depends(get_db)):
    return scan_read_service.detail(db, user, scan_id)


@router.get("/{scan_id}/image")
def scan_image(scan_id: str, user: AppUser = Depends(require_role("PATIENT", "DOCTOR")), db: Session = Depends(get_db)):
    data, content_type, name = scan_read_service.image(db, user, scan_id)
    # Private medical image: the browser must not cache it.
    headers = {"Content-Disposition": f'inline; filename="{name}"', "Cache-Control": "no-store"}
    return Response(content=data, media_type=content_type, headers=headers)
