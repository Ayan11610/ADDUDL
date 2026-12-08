// Field rules for registration, login, profile and passwords (decided 5 Dec 2026, docs/DECISIONS.md),
// with the AUTH-11 wording. The backend checks the same rules; these only give instant feedback.
export const GENDERS = ['Male', 'Female'];
export const SPECIALIZATIONS = ['Neurology', 'Psychiatry', 'Geriatric medicine', 'Radiology', 'General medicine'];

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
// A full name is words of letters only, any alphabet; no digits or symbols (decided 8 Dec 2026).
const NAME = /^\p{L}+(?: \p{L}+)*$/u;
// 0 or +92, then the 10-digit mobile number starting with 3 (11 digits in the 0 form); spaces and
// dashes are ignored. The backend saves it as +92 3XX XXXXXXX (decided 5 Dec 2026).
const PHONE_PK = /^(?:0|\+92)3\d{9}$/;
// Whether a phone value may be typed: digits, spaces, dashes and a leading +, at most 11 digits
// (12 in the +92 form, the same number). Longer input is refused as it is typed.
export function fitsPhone(value) {
  const digits = value.replace(/\D/g, '').length;
  return /^\+?[\d\s-]*$/.test(value) && digits <= (value.startsWith('+') ? 12 : 11);
}

const phoneError = (phone) => required(phone)
  || (!PHONE_PK.test(phone.replace(/[\s-]/g, '')) && 'Enter a number like 0300 0000000');
const PMDC = /^\d{3,6}-[A-Z]$/;

function collect(checks) {
  return Object.fromEntries(Object.entries(checks).filter(([, message]) => message));
}

const required = (value) => (String(value).trim() ? null : 'Required');
const nameError = (name) => required(name)
  || (!NAME.test(name.trim().split(/\s+/).join(' ')) && 'Use letters only');
const emailError = (email) => required(email) || (!EMAIL.test(email.trim()) && 'Enter a valid email');

// Password rules (decided 5 Dec 2026), the same as app/schemas/fields.py and Supabase's policy:
// 8 to 72 characters, upper and lower case, a number, a symbol from Supabase's set, no space at
// either end, and not the email itself.
const SYMBOLS = '!@#$%^&*()_+-=[]{};\'\\:"|<>?,./`~';
export const PASSWORD_HINT = '8+ characters, upper and lower case, a number and a symbol';
const PASSWORD_RULES = [
  [(p) => p.length < 8, 'At least 8 characters'],
  [(p) => p.length > 72, 'At most 72 characters'],
  [(p) => p !== p.trim(), 'No spaces at the start or end'],
  [(p) => !/[A-Z]/.test(p), 'Add an uppercase letter'],
  [(p) => !/[a-z]/.test(p), 'Add a lowercase letter'],
  [(p) => !/\d/.test(p), 'Add at least 1 number'],
  [(p) => ![...p].some((char) => SYMBOLS.includes(char)), 'Add a symbol, like ! or #'],
];

function passwordError(password, email = '') {
  const broken = PASSWORD_RULES.find(([fails]) => fails(password));
  if (broken) return broken[1];
  return email.trim() && password.trim().toLowerCase() === email.trim().toLowerCase()
    && 'Must be different from your email';
}

export function validateAccount({ full_name: name, email, password }) {
  return collect({ full_name: nameError(name), email: emailError(email), password: passwordError(password, email) });
}

export function validateEmail({ email }) {
  return collect({ email: emailError(email) });
}

// New password and its confirmation (AUTH-19, PAT-53, DOC-34).
export function validateNewPassword({ new_password: password, confirm_password: confirm }, email) {
  return collect({
    new_password: passwordError(password, email),
    confirm_password: confirm !== password && 'Passwords do not match',
  });
}

export function validatePasswordChange(values, email) {
  return collect({ current_password: required(values.current_password), ...validateNewPassword(values, email) });
}

// Profile edit (PAT-52, DOC-33): the fields each role may change (F4).
const DETAIL_RULES = {
  PATIENT: validatePatientDetails,
  DOCTOR: (values) => collect({ specialization: SPECIALIZATIONS.includes(values.specialization) ? null : 'Required' }),
};

export function validateProfile(role, values) {
  return collect({ full_name: nameError(values.full_name), ...DETAIL_RULES[role](values) });
}

export function validatePatientDetails({ age, gender, contact_no: phone }) {
  const years = Number(age);
  return collect({
    age: !String(age).trim() ? 'Required' : !(Number.isInteger(years) && years >= 18 && years <= 120)
      && 'Enter an age from 18 to 120',
    gender: GENDERS.includes(gender) ? null : 'Required',
    contact_no: phoneError(phone),
  });
}

export function validateDoctorDetails({ license_no: license, specialization }) {
  return collect({
    license_no: !license.trim() ? 'Required' : !PMDC.test(license.trim().toUpperCase())
      && 'Enter a PMDC number like 12345-N',
    specialization: SPECIALIZATIONS.includes(specialization) ? null : 'Required',
  });
}

// Contact form (PUB-08).
export function validateContact({ name, email, message }) {
  return collect({ name: nameError(name), email: emailError(email), message: required(message) });
}
