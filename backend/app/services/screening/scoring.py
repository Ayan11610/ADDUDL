"""Section scores of the ADDS screening (AD8-style questions, Mini-Cog-style word recall and clock,
orientation to the date). Pure Python: no FastAPI or database imports. Points come from each
question's weight (ScreeningQuestion.weight)."""
from datetime import date, timedelta

# Mini-Cog-style word lists (Borson et al.). Kept in code, not the database; one is picked at
# random when the questionnaire is fetched and the client sends its version back on submit.
WORD_LISTS = {
    "v1": ["Banana", "Sunrise", "Chair"],
    "v2": ["Leader", "Season", "Table"],
    "v3": ["Village", "Kitchen", "Baby"],
    "v4": ["River", "Nation", "Finger"],
}

WEEKDAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]

# Clock task: "10 past 11". The minute hand must point at 2 (8 to 12 minutes) and the hour hand sit
# between 11 and 12 on the dial (10.5 to 11.75).
MINUTE_RANGE = (8, 12)
HOUR_RANGE = (10.5, 11.75)
DATE_TOLERANCE_DAYS = 1
FUZZY_MIN_LENGTH = 5


def levenshtein(a: str, b: str) -> int:
    previous = list(range(len(b) + 1))
    for i, char_a in enumerate(a, 1):
        current = [i]
        for j, char_b in enumerate(b, 1):
            current.append(min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + (char_a != char_b)))
        previous = current
    return previous[-1]


def _same_word(typed: str, word: str) -> bool:
    typed, word = typed.strip().lower(), word.lower()
    return typed == word or (len(word) >= FUZZY_MIN_LENGTH and levenshtein(typed, word) <= 1)


def recall_score(typed_words: list[str], words: list[str], weight: int) -> int:
    """Points per registered word typed back: any order, case and spaces ignored, one typo allowed
    in words of 5+ letters, each word counted once."""
    remaining = list(words)
    for typed in typed_words:
        found = next((word for word in remaining if _same_word(typed, word)), None)
        if found:
            remaining.remove(found)
    return (len(words) - len(remaining)) * weight


def clock_score(answer: dict, weight: int) -> int:
    minute_ok = MINUTE_RANGE[0] <= answer["minute"] <= MINUTE_RANGE[1]
    hour_ok = HOUR_RANGE[0] <= answer["hour"] <= HOUR_RANGE[1]
    return weight if minute_ok and hour_ok else 0


def orientation_points(code: str, answer, today: date) -> bool:
    """Year, month and day of week must match today; the date may be one day out."""
    if code == "year":
        return int(answer) == today.year
    if code == "month":
        return int(answer) == today.month
    if code == "weekday":
        return str(answer).lower() == WEEKDAYS[today.weekday()]
    near = {(today + timedelta(days=shift)).day for shift in range(-DATE_TOLERANCE_DAYS, DATE_TOLERANCE_DAYS + 1)}
    return int(answer) in near
