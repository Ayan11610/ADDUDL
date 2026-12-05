"""Display IDs (D13, decided 5 Dec 2026): a prefix and a counter per type, for example P-1042.

The counter is the highest number already used for that prefix plus one, so no extra table is
needed (the data model follows the ERD strictly). Numbers start at 1001.
"""
from sqlalchemy import Integer, cast, func, select
from sqlalchemy.orm import InstrumentedAttribute, Session

FIRST_NUMBER = 1001

PATIENT = "P-"
DOCTOR = "D-"
ADMIN = "ADM-"
SCAN = "A-"
SCREENING = "SC-"
APPOINTMENT = "AP-"


def next_id(db: Session, id_column: InstrumentedAttribute, prefix: str) -> str:
    number = cast(func.substr(id_column, len(prefix) + 1), Integer)
    highest = db.scalar(select(func.max(number)).where(id_column.like(f"{prefix}%")))
    return f"{prefix}{(highest or FIRST_NUMBER - 1) + 1}"
