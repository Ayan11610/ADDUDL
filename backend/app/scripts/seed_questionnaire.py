"""Seeds the fixed screening questionnaire, its questions and the screening engine row.

PLACEHOLDER CONTENT: decision D1 is open. The team writes the 20 questions, their weights and the
scoring rules before F8; F8 replaces this content. Safe to run again (skips if already seeded).

Run from backend/: python -m app.scripts.seed_questionnaire
"""
from app.db.session import SessionLocal
from app.models import Questionnaire, ScreeningEngine, ScreeningQuestion

QUESTIONNAIRE_ID = "QN-1"
ENGINE_ID = "ENG-1"
TOTAL_QUESTIONS = 20
DOMAINS = ("Memory", "Orientation", "Daily activities")
# Answer scale drawn on the screening boards.
OPTIONS = [
    {"label": "Never", "value": 0},
    {"label": "Sometimes", "value": 1},
    {"label": "Often", "value": 2},
    {"label": "Very often", "value": 3},
]


def main() -> None:
    with SessionLocal() as db:
        if db.get(Questionnaire, QUESTIONNAIRE_ID):
            print("Questionnaire already seeded.")
            return

        db.add(ScreeningEngine(engine_id=ENGINE_ID, rule_set_version="placeholder-D1", threshold_score=13))
        db.add(Questionnaire(
            questionnaire_id=QUESTIONNAIRE_ID,
            title="Cognitive screening (placeholder until D1)",
            version="placeholder-D1",
            total_questions=TOTAL_QUESTIONS,
        ))
        db.flush()
        for number in range(1, TOTAL_QUESTIONS + 1):
            db.add(ScreeningQuestion(
                question_id=f"{QUESTIONNAIRE_ID}-Q{number:02d}",
                questionnaire_id=QUESTIONNAIRE_ID,
                engine_id=ENGINE_ID,
                domain=DOMAINS[(number - 1) % len(DOMAINS)],
                question_text=f"Placeholder question {number} (the team writes this text, D1).",
                options=OPTIONS,
                weight=1,
            ))
        db.commit()
        print(f"Seeded placeholder questionnaire {QUESTIONNAIRE_ID} with {TOTAL_QUESTIONS} questions.")


if __name__ == "__main__":
    main()
