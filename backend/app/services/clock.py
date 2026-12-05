"""Today's date in Pakistan (UTC+5, no daylight saving), so "today" and "upcoming" do not depend on
the server's time zone."""
from datetime import date, datetime, timedelta, timezone

PKT = timezone(timedelta(hours=5))


def now() -> datetime:
    return datetime.now(PKT)


def today() -> date:
    return now().date()


def day_of(value: date | datetime) -> date:
    """The Pakistan date of a timestamp; a plain date stays as it is."""
    return value.astimezone(PKT).date() if isinstance(value, datetime) else value
