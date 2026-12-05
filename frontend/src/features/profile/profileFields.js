// What each role's profile shows and edits (F4, D3: ERD fields only). Patient: age in the date of
// birth position, medical history in the City position (decided 5 Dec 2026). Doctor: hospital and
// phone are not in the ERD and are left out; the PMDC number is shown but never edited. Admin: the
// same profile card, view only, no editable fields (decided 5 Dec 2026).
const EMPTY = '—';

export const PROFILE_FIELDS = {
  PATIENT: {
    subtitle: () => 'Patient',
    rows: (user) => [
      ['Full name', user.full_name],
      ['Email', user.email],
      ['Phone', user.patient.contact_no],
      ['Age', user.patient.age],
      ['Gender', user.patient.gender],
      ['Medical history', user.patient.medical_history || EMPTY],
    ],
    editable: (user) => ({
      full_name: user.full_name,
      contact_no: user.patient.contact_no ?? '',
      age: String(user.patient.age ?? ''),
      gender: user.patient.gender ?? '',
      medical_history: user.patient.medical_history ?? '',
    }),
    toRequest: (values) => ({ ...values, age: Number(values.age) }),
  },
  DOCTOR: {
    subtitle: (user) => user.doctor.specialization,
    rows: (user) => [
      ['Full name', user.full_name],
      ['Email', user.email],
      ['Specialty', user.doctor.specialization],
      ['PMDC', user.doctor.license_no],
    ],
    editable: (user) => ({ full_name: user.full_name, specialization: user.doctor.specialization ?? '' }),
    toRequest: (values) => values,
  },
  ADMIN: {
    subtitle: () => 'Administrator',
    rows: (user) => [
      ['Full name', user.full_name],
      ['Email', user.email],
      ['Role', 'Administrator'],
    ],
  },
};
