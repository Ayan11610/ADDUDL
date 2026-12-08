"""Demo data for the evaluation (F16, decided 8 Dec 2026), listed in demo_data.py. Accounts get a
confirmed Supabase Auth user with DEMO_PASSWORD from backend/.env (never committed); screenings
and appointments go through the app's own services, so they follow the same rules as real use.
Needs the first admin (seed_admin) to record who decided the doctors. MRI scans are uploaded
through the app afterwards; --remove also deletes those scans and their Storage files.

Run from backend/: python -m app.scripts.seed_demo            creates the demo data
                   python -m app.scripts.seed_demo --remove   removes it again
"""
import sys

from sqlalchemy import delete, or_, select
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.supabase import supabase_client
from app.db.session import SessionLocal
from app.models import Admin, AppUser, Doctor, MRIScan, Patient
from app.schemas.register import DoctorRegisterIn, PatientRegisterIn
from app.schemas.screening import SubmitIn
from app.scripts.demo_data import DOCTORS, PATIENTS, WORD_LIST, screening_answers
from app.services import clock, id_service, screening_service, verification_service
from app.services.booking import availability, booking_service, slots, status_service

EMAILS = [person["email"] for person in DOCTORS + PATIENTS]


def create_auth_user(email: str, password: str) -> str:
    with supabase_client() as client:
        response = client.post("/auth/v1/admin/users", json={"email": email, "password": password, "email_confirm": True})
    if response.status_code >= 400:
        sys.exit(f"Supabase Auth refused {email}: {response.text}")
    return response.json()["id"]


def add_user(db: Session, details, role: str, status: str) -> AppUser:
    user = AppUser(
        user_id=create_auth_user(details.email, details.password),
        full_name=details.full_name, email=details.email, role=role, account_status=status,
    )
    db.add(user)
    db.flush()
    return user


def add_doctor(db: Session, data: dict, password: str, admin_id: str) -> Doctor:
    details = DoctorRegisterIn(**data, password=password)
    user = add_user(db, details, "DOCTOR", "PENDING")
    doctor = Doctor(
        doctor_id=id_service.next_id(db, Doctor.doctor_id, id_service.DOCTOR), user_id=user.user_id,
        specialization=details.specialization, license_no=details.license_no, is_verified=False,
    )
    db.add(doctor)
    if data["decision"]:
        verification_service.update_verification(doctor, user, data["decision"] == "VERIFIED", admin_id)
    db.commit()
    return doctor


def add_patient(db: Session, data: dict, password: str) -> tuple[AppUser, Patient]:
    details = PatientRegisterIn(**{key: data[key] for key in PatientRegisterIn.model_fields if key in data}, password=password)
    user = add_user(db, details, "PATIENT", "ACTIVE")
    patient = Patient(
        patient_id=id_service.next_id(db, Patient.patient_id, id_service.PATIENT), user_id=user.user_id,
        age=details.age, gender=details.gender, contact_no=details.contact_no, medical_history=details.medical_history,
    )
    db.add(patient)
    db.commit()
    return user, patient


def free_slots(db: Session, doctor_id: str):
    """The doctor's free slots in the booking window, earliest first (D4 clinic hours)."""
    first, last = slots.window()
    used = availability.taken(db, [doctor_id], first, last).get(doctor_id, set())
    for day, day_slots in availability.window_slots(used):
        for slot, free in day_slots:
            if free:
                yield day, slot


def create(password: str) -> None:
    settings = get_settings()
    with SessionLocal() as db:
        if db.scalar(select(AppUser).where(AppUser.email.in_(EMAILS))):
            sys.exit("Demo data already exists. Run with --remove first.")
        admin_user = db.scalar(select(AppUser).where(AppUser.email == settings.admin_email))
        if admin_user is None:
            sys.exit("Run python -m app.scripts.seed_admin first.")
        admin_id = db.scalar(select(Admin.admin_id).where(Admin.user_id == admin_user.user_id))
        doctors = {data["key"]: add_doctor(db, data, password, admin_id) for data in DOCTORS}
        doctor = doctors["sana"]
        doctor_user = db.get(AppUser, doctor.user_id)
        times = free_slots(db, doctor.doctor_id)
        questionnaire_id = screening_service.get_questionnaire(db).questionnaire_id
        for data in PATIENTS:
            user, patient = add_patient(db, data, password)
            body = SubmitIn(questionnaire_id=questionnaire_id, word_list_version=WORD_LIST,
                            answers=screening_answers(data["screening"], clock.today()))
            result = screening_service.submit(db, user, body)
            day, slot = next(times)
            appointment = booking_service.create(db, patient.patient_id, doctor.doctor_id, day, slot, data["reason"])
            db.commit()
            if data["appointment"] == "CONFIRMED":
                status_service.confirm(db, doctor_user, appointment.appointment_id)
            elif data["appointment"] == "CANCELLED":
                status_service.cancel(db, user, appointment.appointment_id)
            print(f"{patient.patient_id} {data['full_name']}: screening {result.risk_level}, "
                  f"{appointment.appointment_id} {data['appointment']} on {day} {slot}")
        for data in DOCTORS:
            print(f"{doctors[data['key']].doctor_id} {data['full_name']}: {data['decision'] or 'PENDING'}")


def remove() -> None:
    bucket = get_settings().storage_bucket
    with SessionLocal() as db:
        users = db.scalars(select(AppUser).where(AppUser.email.in_(EMAILS))).all()
        user_ids = [user.user_id for user in users]
        patient_ids = select(Patient.patient_id).where(Patient.user_id.in_(user_ids))
        scans = db.scalars(select(MRIScan).where(or_(MRIScan.patient_id.in_(patient_ids), MRIScan.uploaded_by.in_(user_ids)))).all()
        with supabase_client() as client:
            for scan in scans:
                client.delete(f"/storage/v1/object/{bucket}/{scan.file_path}")
            db.execute(delete(MRIScan).where(MRIScan.scan_id.in_([scan.scan_id for scan in scans])))
            db.execute(delete(AppUser).where(AppUser.user_id.in_(user_ids)))
            db.commit()
            for user_id in user_ids:
                client.delete(f"/auth/v1/admin/users/{user_id}")
        print(f"Removed {len(users)} demo accounts and {len(scans)} scans.")


def main() -> None:
    if "--remove" in sys.argv:
        remove()
        return
    password = get_settings().demo_password
    if not password:
        sys.exit("Set DEMO_PASSWORD in backend/.env first.")
    create(password)


if __name__ == "__main__":
    main()
