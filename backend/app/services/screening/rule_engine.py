"""Generic rule engine for the screening expert system (module 3, rule-based in Phase 1). Rules and
reason texts live in rules.json as conditions over named facts, so thresholds and messages change
without code changes. Pure Python: no FastAPI or database imports.

A condition is {"all": [...]}, {"any": [...]} or {"fact": name, "op": op, "value": number}. A fact
that was not measured (the red-flag short-circuit skips the later sections) never matches."""
import json
import operator
from functools import lru_cache
from pathlib import Path

RULES_FILE = Path(__file__).with_name("rules.json")

_OPS = {
    "==": operator.eq,
    "!=": operator.ne,
    ">=": operator.ge,
    "<=": operator.le,
    ">": operator.gt,
    "<": operator.lt,
}


@lru_cache
def load_rules() -> dict:
    return json.loads(RULES_FILE.read_text(encoding="utf-8"))


def matches(condition: dict, facts: dict) -> bool:
    if "all" in condition:
        return all(matches(part, facts) for part in condition["all"])
    if "any" in condition:
        return any(matches(part, facts) for part in condition["any"])
    value = facts.get(condition["fact"])
    return value is not None and _OPS[condition["op"]](value, condition["value"])


def first_match(rules: list[dict], facts: dict) -> dict:
    """Rules are in priority order; the first whose condition holds decides (the last has none)."""
    return next(rule for rule in rules if matches(rule["when"], facts))


def reasons(templates: list[dict], facts: dict) -> list[str]:
    return [item["text"].format(**facts) for item in templates if matches(item["when"], facts)]
