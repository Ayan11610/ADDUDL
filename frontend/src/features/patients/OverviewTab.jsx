// Overview tab of the doctor's patient profile (doc-Patient DOC-12): Recent (screenings, uploads and
// past visits with this doctor, decided 7 Dec 2026) and Contact (phone and email; City is not in
// the ERD).
import { useOutletContext } from 'react-router-dom';
import ActivityList from '../dashboard/ActivityList.jsx';

export default function OverviewTab() {
  const patient = useOutletContext();

  return (
    <div className="g2">
      {patient.recent.length > 0
        ? <ActivityList rows={patient.recent} forDoctor />
        : <section className="sec"><div className="sh">Recent</div><p className="mu">Nothing yet.</p></section>}
      <section className="sec">
        <div className="sh">Contact</div>
        <div className="kv">
          <span>Phone</span><div>{patient.contact_no || '—'}</div>
          <span>Email</span><div>{patient.email}</div>
        </div>
      </section>
    </div>
  );
}
