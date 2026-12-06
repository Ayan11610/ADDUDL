"""ScreeningEngine (class diagram 5.3, sequence 5.4.5): validateResponses, then the scores,
determineRiskLevel and recommendMRI. Pure Python: no FastAPI or database imports; the service saves
the result (saveResult).

Questions are plain dicts {question_id, domain, options, weight}. A question id ends with its code,
for example QN-1-Q03-SUDDEN-ONSET has the code sudden_onset. When a red flag is answered Yes the
client submits straight after the safety check, so only the context questions are required then."""
from dataclasses import dataclass
from datetime import date

from app.services.screening import rule_engine, scoring

YES = "yes"
TASK_DOMAINS = ("memory_registration", "clock", "memory_recall")
MAX_TRIES = 3


@dataclass
class Evaluation:
    total_score: float
    risk_level: str
    mri_recommended: bool
    details: dict


def code_of(question_id: str) -> str:
    return question_id.split("-", 3)[3].lower().replace("-", "_")


def _valid(question: dict, answer) -> bool:
    domain, options = question["domain"], question["options"]
    if domain == "memory_registration":
        return isinstance(answer, dict) and answer.get("tries") in range(1, MAX_TRIES + 1)
    if domain == "clock":
        return (
            isinstance(answer, dict)
            and isinstance(answer.get("hour"), (int, float)) and 0 <= answer["hour"] < 12
            and isinstance(answer.get("minute"), int) and 0 <= answer["minute"] <= 59
        )
    if domain == "memory_recall":
        return isinstance(answer, list) and len(answer) <= 3 and all(isinstance(word, str) for word in answer)
    if options and "input" in options[0]:
        return isinstance(answer, int) and not isinstance(answer, bool) and options[0]["min"] <= answer <= options[0]["max"]
    return answer in {option["value"] for option in options}


def validate_responses(questions: list[dict], answers: dict) -> dict[str, str]:
    """The questions left unanswered or answered with a value the question does not offer."""
    short_circuit = any(
        answers.get(q["question_id"]) == YES for q in questions if q["domain"] == "red_flag"
    )
    errors = {}
    for question in questions:
        question_id = question["question_id"]
        required = not short_circuit or question["domain"] == "context"
        if question_id not in answers or answers[question_id] in (None, ""):
            if required:
                errors[question_id] = "Answer this question"
        elif not _valid(question, answers[question_id]):
            errors[question_id] = "Choose one of the answers"
    return errors


def _section_scores(questions: list[dict], answers: dict, words: list[str], today: date) -> dict:
    by_domain = {}
    for question in questions:
        by_domain.setdefault(question["domain"], []).append(question)

    def answer(question: dict):
        return answers[question["question_id"]]

    ad8 = by_domain["ad8"]
    recall = by_domain["memory_recall"][0]
    clock = by_domain["clock"][0]
    orientation = by_domain["orientation"]
    recall_score = scoring.recall_score(answer(recall), words, recall["weight"])
    clock_score = scoring.clock_score(answer(clock), clock["weight"])
    orientation_score = sum(
        q["weight"] for q in orientation if scoring.orientation_points(code_of(q["question_id"]), answer(q), today)
    )
    risk_factors = [code_of(q["question_id"]) for q in by_domain["risk_factor"] if answer(q) == YES]
    mini_cog_max = recall["weight"] * len(words) + clock["weight"]
    facts = {
        "ad8Score": sum(q["weight"] for q in ad8 if answer(q) == YES),
        "ad8DontKnowCount": sum(1 for q in ad8 if answer(q) == "dont_know"),
        "recallScore": recall_score,
        "clockScore": clock_score,
        "miniCogScore": recall_score + clock_score,
        "orientationScore": orientation_score,
        "orientationErrors": sum(q["weight"] for q in orientation) - orientation_score,
        "riskFactorCount": len(risk_factors),
    }
    total = facts["ad8Score"] + (mini_cog_max - facts["miniCogScore"]) + facts["orientationErrors"]
    return {"facts": facts, "riskFactors": risk_factors, "total": total}


def evaluate(questions: list[dict], answers: dict, word_list_version: str, today: date) -> Evaluation:
    """Scores the answers and applies the rules in priority order (determineRiskLevel,
    recommendMRI). The composite total is 0 to 17; higher means more concern."""
    rules = rule_engine.load_rules()
    context = {code_of(q["question_id"]): answers.get(q["question_id"]) for q in questions if q["domain"] == "context"}
    red_flags = [
        code_of(q["question_id"]) for q in questions if q["domain"] == "red_flag" and answers.get(q["question_id"]) == YES
    ]
    facts = {"redFlagCount": len(red_flags)}
    risk_factors, total = [], 0
    if not red_flags:
        sections = _section_scores(questions, answers, scoring.WORD_LISTS[word_list_version], today)
        facts |= sections["facts"]
        risk_factors, total = sections["riskFactors"], sections["total"]

    rule = rule_engine.first_match(rules["rules"], facts)
    details = {
        "ruleSetVersion": rules["ruleSetVersion"],
        "answeredBy": context.get("answered_by"),
        "educationYears": context.get("education_years"),
        "wordListVersion": word_list_version,
        "redFlags": red_flags,
        **{key: facts.get(key) for key in (
            "ad8Score", "ad8DontKnowCount", "recallScore", "clockScore",
            "miniCogScore", "orientationScore", "orientationErrors",
        )},
        "riskFactors": risk_factors,
        "firedRules": [rule["id"]],
        "reasons": rule_engine.reasons(rules["reasons"], facts),
        "recommendation": rule["message"],
    }
    return Evaluation(float(total), rule["riskLevel"], rule["mriRecommended"], details)
