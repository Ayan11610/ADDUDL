"""The Phase 1 ERD entities (figure 5.4). Importing this registers every table for Alembic."""
from app.models.admin import Admin
from app.models.app_user import AppUser
from app.models.appointment import Appointment
from app.models.cognitive_screening import CognitiveScreening
from app.models.doctor import Doctor
from app.models.mri_scan import MRIScan
from app.models.patient import Patient
from app.models.questionnaire import Questionnaire
from app.models.screening_engine import ScreeningEngine
from app.models.screening_question import ScreeningQuestion

__all__ = [
    "Admin",
    "AppUser",
    "Appointment",
    "CognitiveScreening",
    "Doctor",
    "MRIScan",
    "Patient",
    "Questionnaire",
    "ScreeningEngine",
    "ScreeningQuestion",
]
