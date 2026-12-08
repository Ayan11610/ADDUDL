"""Field rules shared by registration (UC-02) and profile editing (UC-03). Rules and messages were
decided on 5 Dec 2026 (docs/DECISIONS.md) and use the wording of the AUTH-11 board."""
import re

EMAIL = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
# A full name is words of letters only, any alphabet; no digits or symbols (decided 8 Dec 2026).
NAME = re.compile(r"^[^\W\d_]+(?: [^\W\d_]+)*$")
# 0 or +92, then the 10-digit mobile number starting with 3 (11 digits in the 0 form).
PHONE_PK = re.compile(r"^(?:0|\+92)(3\d{9})$")
PMDC = re.compile(r"^\d{3,6}-[A-Z]$")
GENDERS = ("Male", "Female")
SPECIALIZATIONS = ("Neurology", "Psychiatry", "Geriatric medicine", "Radiology", "General medicine")
# Supabase's "symbols" character set, so a password we accept is never refused by Supabase.
SYMBOLS = "!@#$%^&*()_+-=[]{};'\\:\"|<>?,./`~"


def required(value: str | None) -> str:
    value = (value or "").strip()
    if not value:
        raise ValueError("Required")
    return value


def check_name(value: str | None) -> str:
    value = " ".join(required(value).split())
    if not NAME.match(value):
        raise ValueError("Use letters only")
    return value


def check_email(value: str) -> str:
    value = required(value).lower()
    if not EMAIL.match(value):
        raise ValueError("Enter a valid email")
    return value


def check_password(value: str) -> str:
    """Password rules (decided 5 Dec 2026): 8 to 72 characters (Supabase keeps at most 72), upper and
    lower case letters, a number and a symbol from Supabase's own set, no space at either end. The
    same rules are in frontend/src/lib/validators.js and in Supabase's password policy."""
    for broken, message in [
        (len(value) < 8, "At least 8 characters"),
        (len(value) > 72, "At most 72 characters"),
        (value != value.strip(), "No spaces at the start or end"),
        (not re.search(r"[A-Z]", value), "Add an uppercase letter"),
        (not re.search(r"[a-z]", value), "Add a lowercase letter"),
        (not re.search(r"\d", value), "Add at least 1 number"),
        (not any(char in SYMBOLS for char in value), "Add a symbol, like ! or #"),
    ]:
        if broken:
            raise ValueError(message)
    return value


def check_not_email(password: str, email: str) -> None:
    if password.strip().lower() == email.strip().lower():
        raise ValueError("Must be different from your email")


def check_age(value: int | None) -> int:
    if value is None or not 18 <= value <= 120:
        raise ValueError("Enter an age from 18 to 120")
    return value


def check_gender(value: str | None) -> str:
    if value not in GENDERS:
        raise ValueError("Required")
    return value


def check_phone(value: str | None) -> str:
    """A Pakistani mobile number, typed as 03XXXXXXXXX (11 digits) or +92 3XX XXXXXXX; spaces and
    dashes are ignored. Saved as +92 3XX XXXXXXX (decided 5 Dec 2026)."""
    digits = re.sub(r"[\s-]", "", required(value))
    match = PHONE_PK.match(digits)
    if digits.startswith("0") and len(digits) > 11:
        raise ValueError("11 digits max")
    if not match:
        raise ValueError("Enter a number like 0300 0000000")
    number = match.group(1)
    return f"+92 {number[:3]} {number[3:]}"


def check_license(value: str) -> str:
    value = required(value).upper()
    if not PMDC.match(value):
        raise ValueError("Enter a PMDC number like 12345-N")
    return value


def check_specialization(value: str | None) -> str:
    if value not in SPECIALIZATIONS:
        raise ValueError("Required")
    return value


def clean_history(value: str | None) -> str | None:
    return value.strip() or None if value else None
