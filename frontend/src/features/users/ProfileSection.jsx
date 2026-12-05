// Profile card of a user's page: the ERD fields only (D3). Patient: phone, age, gender and medical
// history (City and date of birth are not stored). Doctor: specialty and PMDC (Hospital and phone
// are not stored).
export default function ProfileSection({ user }) {
  const rows = [['Full name', user.full_name], ['Email', user.email]];
  if (user.patient) {
    rows.push(
      ['Phone', user.patient.contact_no],
      ['Age', user.patient.age],
      ['Gender', user.patient.gender],
      ['Medical history', user.patient.medical_history],
    );
  }
  if (user.doctor) {
    rows.push(['Specialty', user.doctor.specialization], ['PMDC', user.doctor.license_no]);
  }

  return (
    <section className="sec">
      <div className="sh">Profile</div>
      <div className="kv">
        {rows.map(([label, value]) => [
          <span key={`${label}-label`}>{label}</span>,
          <div key={label}>{value ?? '—'}</div>,
        ])}
      </div>
    </section>
  );
}
