"""Cognitive screening (UC-05, SFR-004, SFR-005; sequence 5.4.5, state machine 5.5): questionnaire
displayed → responses submitted → incomplete (back) or evaluated → score, risk level → result
saved. Only the patient submits; a doctor reads a screening of their own patient (D11).

Data with no column of its own (the section scores, reasons, word list) goes in
CognitiveScreening.responses under the reserved key "_evaluation" (no schema change, decided 6 Dec
2026). If evaluation fails, the answers are still saved with the result empty (UC-05 exception);
the result is worked out the next time the screening is opened."""
import logging
import random

from sqlalchemy import exists, select
from sqlalchemy.orm import Session

from app.core.errors import ApiError
from app.models import (
    Appointment, AppUser, CognitiveScreening, Doctor, Patient, Questionnaire, ScreeningEngine, ScreeningQuestion,
)
from app.schemas.screening import (
    AnswerRow, DetailOut, HistoryRow, QuestionnaireOut, QuestionOut, ResultOut, SubmitIn,
)
from app.services import clock, id_service
from app.services.screening import engine
from app.services.screening.rule_engine import load_rules
from app.services.screening.scoring import WORD_LISTS

EVALUATION_KEY = "_evaluation"
logger = logging.getLogger(__name__)


def _questionnaire(db: Session) -> Questionnaire:
    questionnaire = db.scalar(select(Questionnaire).order_by(Questionnaire.questionnaire_id))
    if questionnaire is None:
        raise ApiError(503, "SCREENING_UNAVAILABLE", "The screening is not available right now.")
    return questionnaire


def _questions(db: Session, questionnaire_id: str) -> list[dict]:
    rows = db.scalars(
        select(ScreeningQuestion)
        .where(ScreeningQuestion.questionnaire_id == questionnaire_id)
        .order_by(ScreeningQuestion.question_id)
    ).all()
    return [QuestionOut.model_validate(row, from_attributes=True).model_dump() for row in rows]


def get_questionnaire(db: Session) -> QuestionnaireOut:
    questionnaire = _questionnaire(db)
    version = random.choice(sorted(WORD_LISTS))
    return QuestionnaireOut(
        questionnaire_id=questionnaire.questionnaire_id,
        title=questionnaire.title,
        version=questionnaire.version,
        total_questions=questionnaire.total_questions,
        questions=_questions(db, questionnaire.questionnaire_id),
        word_list_version=version,
        words=WORD_LISTS[version],
    )


def _evaluate(screening: CognitiveScreening, questions: list[dict]) -> None:
    """Fills in the result, or leaves it empty if the engine fails (UC-05 exception)."""
    answers = {key: value for key, value in screening.responses.items() if key != EVALUATION_KEY}
    version = screening.responses[EVALUATION_KEY]["wordListVersion"]
    try:
        result = engine.evaluate(questions, answers, version, clock.today())
    except Exception:
        logger.exception("Screening %s could not be evaluated; answers kept", screening.screening_id)
        return
    screening.responses = answers | {EVALUATION_KEY: result.details}
    screening.total_score = result.total_score
    screening.risk_level = result.risk_level
    screening.mri_recommended = result.mri_recommended


def submit(db: Session, user: AppUser, body: SubmitIn) -> ResultOut:
    questionnaire = _questionnaire(db)
    if body.questionnaire_id != questionnaire.questionnaire_id or body.word_list_version not in WORD_LISTS:
        raise ApiError(422, "QUESTIONNAIRE_CHANGED", "The screening has changed. Please start again.")
    questions = _questions(db, questionnaire.questionnaire_id)
    answers = {q["question_id"]: body.answers[q["question_id"]] for q in questions if q["question_id"] in body.answers}
    errors = engine.validate_responses(questions, answers)
    if errors:
        # PAT-06 (validateResponses): incomplete responses go back to the patient.
        count = len(errors)
        raise ApiError(422, "INCOMPLETE_RESPONSES", f"{count} question{'s' if count > 1 else ''} unanswered", errors)

    screening = CognitiveScreening(
        screening_id=id_service.next_id(db, CognitiveScreening.screening_id, id_service.SCREENING),
        patient_id=db.scalar(select(Patient.patient_id).where(Patient.user_id == user.user_id)),
        questionnaire_id=questionnaire.questionnaire_id,
        engine_id=db.scalar(select(ScreeningEngine.engine_id).order_by(ScreeningEngine.engine_id)),
        responses=answers | {EVALUATION_KEY: {
            "ruleSetVersion": load_rules()["ruleSetVersion"],
            "wordListVersion": body.word_list_version,
        }},
        screened_at=clock.now(),
    )
    _evaluate(screening, questions)
    db.add(screening)
    db.commit()
    return _result(screening)


def _result(screening: CognitiveScreening) -> ResultOut:
    answers = [key for key in screening.responses if key != EVALUATION_KEY]
    evaluated = screening.risk_level is not None
    return ResultOut(
        screening_id=screening.screening_id,
        screened_at=screening.screened_at,
        total_score=screening.total_score,
        risk_level=screening.risk_level,
        mri_recommended=screening.mri_recommended,
        question_count=len(answers),
        evaluation=screening.responses[EVALUATION_KEY] if evaluated else None,
    )


def history(db: Session, user: AppUser) -> list[HistoryRow]:
    rows = db.scalars(
        select(CognitiveScreening)
        .join(Patient, Patient.patient_id == CognitiveScreening.patient_id)
        .where(Patient.user_id == user.user_id)
        .order_by(CognitiveScreening.screened_at.desc())
    ).all()
    return [HistoryRow.model_validate(row, from_attributes=True) for row in rows]


def _can_read(db: Session, user: AppUser, screening: CognitiveScreening) -> bool:
    if user.role == "PATIENT":
        return db.scalar(select(Patient.user_id).where(Patient.patient_id == screening.patient_id)) == user.user_id
    # D11: a doctor's patient has at least one CONFIRMED appointment with that doctor.
    return db.scalar(select(exists().where(
        Appointment.patient_id == screening.patient_id,
        Appointment.status == "CONFIRMED",
        Appointment.doctor_id == select(Doctor.doctor_id).where(Doctor.user_id == user.user_id).scalar_subquery(),
    )))


def detail(db: Session, user: AppUser, screening_id: str) -> DetailOut:
    screening = db.get(CognitiveScreening, screening_id)
    if screening is None:
        raise ApiError(404, "SCREENING_NOT_FOUND", "This screening does not exist.")
    if not _can_read(db, user, screening):
        raise ApiError(403, "SCREENING_FORBIDDEN", "You do not have access to this screening.")
    questions = _questions(db, screening.questionnaire_id)
    if screening.risk_level is None:
        _evaluate(screening, questions)
        db.commit()
    rows = [
        AnswerRow(**{key: q[key] for key in ("question_id", "domain", "question_text", "options")},
                  answer=screening.responses[q["question_id"]])
        for q in questions
        if q["question_id"] in screening.responses
    ]
    return DetailOut(**_result(screening).model_dump(), answers=rows)
