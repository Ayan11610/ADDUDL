"""What the demo seed creates (F16 demo data, decided 8 Dec 2026): three doctors (one verified, one
pending, one rejected) and three patients with low and high screenings and appointments in every
status. The names follow the boards. All demo emails share one prefix so the seed can find and
remove them again. MRI scans are not here: they are uploaded through the app with real images."""
from datetime import date

from app.services.screening.scoring import WORD_LISTS

EMAIL_PREFIX = "demo."
WORD_LIST = "v1"

DOCTORS = [
    {"key": "sana", "full_name": "Dr. Sana Malik", "email": "demo.sana.malik@example.com",
     "specialization": "Neurology", "license_no": "48213-N", "decision": "VERIFIED"},
    {"key": "usman", "full_name": "Dr. Usman Ali", "email": "demo.usman.ali@example.com",
     "specialization": "Psychiatry", "license_no": "51207-P", "decision": None},
    {"key": "hina", "full_name": "Dr. Hina Khan", "email": "demo.hina.khan@example.com",
     "specialization": "Geriatric medicine", "license_no": "33918-G", "decision": "REJECTED"},
]

# Each patient's screening level and appointment with Dr. Sana Malik, in that status.
PATIENTS = [
    {"full_name": "Ahmed Raza", "email": "demo.ahmed.raza@example.com", "age": 67, "gender": "Male",
     "contact_no": "03001234567", "medical_history": "High blood pressure.",
     "screening": "high", "appointment": "CONFIRMED", "reason": "Memory changes over the last year."},
    {"full_name": "Nasreen Akhtar", "email": "demo.nasreen.akhtar@example.com", "age": 72, "gender": "Female",
     "contact_no": "03111234567", "medical_history": None,
     "screening": "high", "appointment": "PENDING", "reason": "Forgetting appointments."},
    {"full_name": "Tariq Mehmood", "email": "demo.tariq.mehmood@example.com", "age": 59, "gender": "Male",
     "contact_no": "03211234567", "medical_history": None,
     "screening": "low", "appointment": "CANCELLED", "reason": "Routine check."},
]

AD8_CODES = ("JUDGMENT", "INTEREST", "REPETITION", "LEARNING", "MONTH-YEAR", "FINANCES", "APPOINTMENTS", "DAILY")
WEEKDAYS = ("monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday")


def screening_answers(level: str, today: date) -> dict:
    """Answers a patient would give: "low" answers everything as expected, "high" reports changes
    on every AD8 question, misses the words and the clock, so the engine recommends an MRI."""
    low = level == "low"
    change = "no" if low else "yes"
    answers = {
        "QN-1-Q01-ANSWERED-BY": "family_member",
        "QN-1-Q02-EDUCATION-YEARS": 14,
        "QN-1-Q03-SUDDEN-ONSET": "no",
        "QN-1-Q04-HEAD-INJURY": "no",
        "QN-1-Q05-NEURO-SIGNS": "no",
        "QN-1-Q06-FLUCTUATING-CONFUSION": "no",
        "QN-1-Q07-WORD-REGISTRATION": {"tries": 1 if low else 3},
        "QN-1-Q16-CLOCK": {"hour": 11.1, "minute": 10} if low else {"hour": 3, "minute": 45},
        "QN-1-Q17-YEAR": today.year,
        "QN-1-Q18-MONTH": today.month,
        "QN-1-Q19-DATE": today.day,
        "QN-1-Q20-WEEKDAY": WEEKDAYS[today.weekday()],
        "QN-1-Q21-WORD-RECALL": WORD_LISTS[WORD_LIST] if low else [],
        "QN-1-Q22-FAMILY-HISTORY": change,
        "QN-1-Q23-DIABETES": "no",
        "QN-1-Q24-HYPERTENSION": change,
        "QN-1-Q25-STROKE": "no",
    }
    for number, code in enumerate(AD8_CODES, start=8):
        answers[f"QN-1-Q{number:02d}-AD8-{code}"] = change
    return answers
