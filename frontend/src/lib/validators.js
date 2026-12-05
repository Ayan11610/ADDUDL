// Registration field rules (decided 5 Dec 2026, docs/DECISIONS.md), with the AUTH-11 wording.
// The backend checks the same rules; these only give instant feedback.
export const GENDERS = ['Male', 'Female'];
export const SPECIALIZATIONS = ['Neurology', 'Psychiatry', 'Geriatric medicine', 'Radiology', 'General medicine'];

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const PHONE_PK = /^\+92 ?3\d{2} ?\d{7}$/;
const PMDC = /^\d{3,6}-[A-Z]$/;

function collect(checks) {
  return Object.fromEntries(Object.entries(checks).filter(([, message]) => message));
}

export function validateAccount({ full_name: name, email, password }) {
  return collect({
    full_name: name.trim() ? null : 'Required',
    email: !email.trim() ? 'Required' : !EMAIL.test(email.trim()) && 'Enter a valid email',
    password: password.length < 8 ? 'At least 8 characters' : !/\d/.test(password) && 'Add at least 1 number',
  });
}

export function validatePatientDetails({ age, gender, contact_no: phone }) {
  const years = Number(age);
  return collect({
    age: !String(age).trim() ? 'Required' : !(Number.isInteger(years) && years >= 18 && years <= 120)
      && 'Enter an age from 18 to 120',
    gender: GENDERS.includes(gender) ? null : 'Required',
    contact_no: !phone.trim() ? 'Required' : !PHONE_PK.test(phone.trim()) && 'Enter a number like +92 300 0000000',
  });
}

export function validateDoctorDetails({ license_no: license, specialization }) {
  return collect({
    license_no: !license.trim() ? 'Required' : !PMDC.test(license.trim().toUpperCase())
      && 'Enter a PMDC number like 12345-N',
    specialization: SPECIALIZATIONS.includes(specialization) ? null : 'Required',
  });
}
