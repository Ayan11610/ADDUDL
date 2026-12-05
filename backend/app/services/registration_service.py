"""Registration (UC-02, sequence 5.4.2): register(details) creates the Supabase Auth user, which
sends the verification email, then createPatientProfile or createDoctorProfile in one step.
Patients start ACTIVE; doctors start PENDING with is_verified false until an admin verifies them
(state machine 5.5)."""
from urllib.parse import urlencode

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.errors import ApiError
from app.core.supabase import supabase_client
from app.models import AppUser, Doctor, Patient
from app.schemas.register import AccountIn, DoctorRegisterIn, PatientRegisterIn
from app.services import id_service



def _email_taken() -> ApiError:
    return ApiError(409, "EMAIL_TAKEN", "Email already registered.")


def _create_auth_user(account: AccountIn) -> str:
    """Supabase signup: stores the password and sends the "Verify your email" email. The link
    returns to the app's email-verified page, carrying the email so a new link can be sent."""
    redirect = f"{get_settings().frontend_origin}/email-verified?{urlencode({'email': account.email})}"
    with supabase_client() as client:
        response = client.post(
            "/auth/v1/signup",
            params={"redirect_to": redirect},
            json={"email": account.email, "password": account.password},
        )
    if response.status_code == 429:
        raise ApiError(429, "TOO_MANY_SIGNUPS", "Too many sign-ups right now. Try again later.")
    response.raise_for_status()
    user = response.json()
    # With email confirmation on, Supabase answers an already used email with a user that has
    # no identities instead of an error (it hides which emails exist).
    if not user.get("identities"):
        raise _email_taken()
    return user["id"]


def _delete_auth_user(user_id: str) -> None:
    with supabase_client() as client:
        client.delete(f"/auth/v1/admin/users/{user_id}")


def register(db: Session, account: AccountIn, role: str, account_status: str, create_profile) -> AppUser:
    if db.scalar(select(AppUser).where(AppUser.email == account.email)):
        raise _email_taken()
    user_id = _create_auth_user(account)
    try:
        user = AppUser(
            user_id=user_id,
            full_name=account.full_name,
            email=account.email,
            role=role,
            account_status=account_status,
        )
        db.add(user)
        db.flush()
        create_profile(db, user_id)
        db.commit()
    except Exception:
        # Keep Supabase Auth and our tables in step: no login without an ADDS account.
        db.rollback()
        _delete_auth_user(user_id)
        raise
    return user


def register_patient(db: Session, details: PatientRegisterIn) -> AppUser:
    def create_patient_profile(db: Session, user_id: str) -> None:
        db.add(Patient(
            patient_id=id_service.next_id(db, Patient.patient_id, id_service.PATIENT),
            user_id=user_id,
            age=details.age,
            gender=details.gender,
            contact_no=details.contact_no,
            medical_history=details.medical_history,
        ))

    return register(db, details, "PATIENT", "ACTIVE", create_patient_profile)


def register_doctor(db: Session, details: DoctorRegisterIn) -> AppUser:
    def create_doctor_profile(db: Session, user_id: str) -> None:
        db.add(Doctor(
            doctor_id=id_service.next_id(db, Doctor.doctor_id, id_service.DOCTOR),
            user_id=user_id,
            specialization=details.specialization,
            license_no=details.license_no,
            is_verified=False,
        ))

    return register(db, details, "DOCTOR", "PENDING", create_doctor_profile)
