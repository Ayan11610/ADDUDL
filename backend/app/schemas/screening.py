"""Cognitive screening (UC-05, SFR-004, SFR-005): the questionnaire, a submission and the saved
results. risk_level, total_score and mri_recommended are empty while evaluation is deferred."""
from datetime import datetime
from typing import Any

from pydantic import BaseModel


class QuestionOut(BaseModel):
    question_id: str
    domain: str
    question_text: str
    options: list[dict[str, Any]]
    weight: int


class QuestionnaireOut(BaseModel):
    questionnaire_id: str
    title: str
    version: str
    total_questions: int
    questions: list[QuestionOut]
    word_list_version: str
    words: list[str]


class SubmitIn(BaseModel):
    questionnaire_id: str
    word_list_version: str
    answers: dict[str, Any]


class ResultOut(BaseModel):
    screening_id: str
    screened_at: datetime
    total_score: float | None
    risk_level: str | None
    mri_recommended: bool | None
    question_count: int
    evaluation: dict[str, Any] | None


class HistoryRow(BaseModel):
    screening_id: str
    screened_at: datetime
    total_score: float | None
    risk_level: str | None
    mri_recommended: bool | None


class AnswerRow(BaseModel):
    question_id: str
    domain: str
    question_text: str
    options: list[dict[str, Any]]
    answer: Any


class DetailOut(ResultOut):
    answers: list[AnswerRow]
