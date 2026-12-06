"""Seeds the fixed screening questionnaire, its questions and the screening engine row (D1, decided
6 Dec 2026): context, safety check (red flags), AD8-style questions, Mini-Cog-style word recall and
clock, orientation and risk factors. Safe to run again: rows are written by id, so a second run
changes nothing, and questions no longer in the list are removed.

The AD8 questions use neutral wording that covers the eight AD8 areas; the official AD8 wording
(Galvin et al., Washington University) replaces it once permission and attribution are confirmed.

Run from backend/: python -m app.scripts.seed_questionnaire
"""
from sqlalchemy import delete

from app.db.session import SessionLocal
from app.models import Questionnaire, ScreeningEngine, ScreeningQuestion
from app.services.screening.rule_engine import load_rules

QUESTIONNAIRE_ID = "QN-1"
ENGINE_ID = "ENG-1"

YES_NO = [{"value": "yes", "label": "Yes"}, {"value": "no", "label": "No"}]
YES_NO_UNSURE = [*YES_NO, {"value": "dont_know", "label": "Don't know"}]
AD8_OPTIONS = [
    {"value": "yes", "label": "Yes, a change"},
    {"value": "no", "label": "No, no change"},
    {"value": "dont_know", "label": "Don't know"},
]
MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September",
          "October", "November", "December"]
WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
AD8_LEAD = "In the last few years, has there been a change because of thinking or memory problems in "

# (code, domain, question text, options, weight). The code ends the question id; the order of the
# list is the order of the questions.
QUESTIONS = [
    ("ANSWERED-BY", "context", "Who is answering this screening?",
     [{"value": "patient", "label": "I am the patient"}, {"value": "family_member", "label": "A family member"}], 0),
    ("EDUCATION-YEARS", "context", "How many years of education has the patient completed?",
     [{"input": "number", "min": 0, "max": 30}], 0),
    ("SUDDEN-ONSET", "red_flag", "Did the memory or thinking problems start suddenly, over days or weeks?", YES_NO, 0),
    ("HEAD-INJURY", "red_flag", "Has there been a head injury recently?", YES_NO, 0),
    ("NEURO-SIGNS", "red_flag", "Is there new weakness, slurred speech or drooping of the face?", YES_NO, 0),
    ("FLUCTUATING-CONFUSION", "red_flag", "Does confusion come and go during the day?", YES_NO, 0),
    ("WORD-REGISTRATION", "memory_registration", "Remember these three words", [], 0),
    ("AD8-JUDGMENT", "ad8", AD8_LEAD + "judgment, for example decisions, money or safety?", AD8_OPTIONS, 1),
    ("AD8-INTEREST", "ad8", AD8_LEAD + "interest in hobbies and activities?", AD8_OPTIONS, 1),
    ("AD8-REPETITION", "ad8", AD8_LEAD + "repeating the same questions, stories or statements?", AD8_OPTIONS, 1),
    ("AD8-LEARNING", "ad8", AD8_LEAD + "learning to use a tool, appliance or gadget?", AD8_OPTIONS, 1),
    ("AD8-MONTH-YEAR", "ad8", AD8_LEAD + "forgetting the correct month or year?", AD8_OPTIONS, 1),
    ("AD8-FINANCES", "ad8", AD8_LEAD + "handling complicated financial matters, for example bills?", AD8_OPTIONS, 1),
    ("AD8-APPOINTMENTS", "ad8", AD8_LEAD + "remembering appointments?", AD8_OPTIONS, 1),
    ("AD8-DAILY", "ad8", AD8_LEAD + "daily problems with thinking and/or memory?", AD8_OPTIONS, 1),
    ("CLOCK", "clock", "Set the clock to 10 past 11", [], 2),
    ("YEAR", "orientation", "What year is it?", [{"input": "number", "min": 1900, "max": 2100}], 1),
    ("MONTH", "orientation", "What month is it?",
     [{"value": number, "label": name} for number, name in enumerate(MONTHS, 1)], 1),
    ("DATE", "orientation", "What is today's date?", [{"input": "number", "min": 1, "max": 31}], 1),
    ("WEEKDAY", "orientation", "What day of the week is it?",
     [{"value": name.lower(), "label": name} for name in WEEKDAYS], 1),
    ("WORD-RECALL", "memory_recall", "Type the three words you were asked to remember", [], 1),
    ("FAMILY-HISTORY", "risk_factor", "Has a parent, brother or sister of the patient had dementia?", YES_NO_UNSURE, 0),
    ("DIABETES", "risk_factor", "Does the patient have diabetes?", YES_NO_UNSURE, 0),
    ("HYPERTENSION", "risk_factor", "Does the patient have high blood pressure?", YES_NO_UNSURE, 0),
    ("STROKE", "risk_factor", "Has the patient had a stroke before?", YES_NO_UNSURE, 0),
]


def main() -> None:
    rules = load_rules()
    ids = [f"{QUESTIONNAIRE_ID}-Q{number:02d}-{code}" for number, (code, *_) in enumerate(QUESTIONS, 1)]
    with SessionLocal() as db:
        db.merge(ScreeningEngine(
            engine_id=ENGINE_ID,
            rule_set_version=rules["ruleSetVersion"],
            threshold_score=rules["thresholdScore"],
        ))
        db.merge(Questionnaire(
            questionnaire_id=QUESTIONNAIRE_ID,
            title="ADDS Cognitive Screening",
            version="1.0",
            total_questions=len(QUESTIONS),
        ))
        db.flush()
        db.execute(delete(ScreeningQuestion).where(
            ScreeningQuestion.questionnaire_id == QUESTIONNAIRE_ID,
            ScreeningQuestion.question_id.not_in(ids),
        ))
        for question_id, (_, domain, text, options, weight) in zip(ids, QUESTIONS):
            db.merge(ScreeningQuestion(
                question_id=question_id,
                questionnaire_id=QUESTIONNAIRE_ID,
                engine_id=ENGINE_ID,
                domain=domain,
                question_text=text,
                options=options,
                weight=weight,
            ))
        db.commit()
    print(f"Seeded questionnaire {QUESTIONNAIRE_ID} with {len(QUESTIONS)} questions.")


if __name__ == "__main__":
    main()
