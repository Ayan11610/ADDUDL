// One doctor in Find a doctor (pat-FindDoctor PAT-32): avatar, name (opens the profile, PAT-33),
// specialization, whether a slot is free in the booking window (D4), and Book. City is not in the
// ERD and is left out.
import { Link } from 'react-router-dom';
import { initials } from '../../lib/format.js';

export default function DoctorCard({ doctor }) {
  return (
    <section className="sec doc-card">
      <div className="row">
        <div className="av l">{initials(doctor.full_name)}</div>
        <div>
          <Link className="doc-name" to={`/patient/appointments/doctors/${doctor.doctor_id}`}><b>{doctor.full_name}</b></Link>
          <div className="mu doc-spec">{doctor.specialization || 'Doctor'}</div>
        </div>
      </div>
      <div className="row doc-foot">
        {doctor.available
          ? <span className="s ok"><i />Available</span>
          : <span className="s g"><i />No free slots</span>}
        <Link className="btn bp" to={`/patient/appointments/book/${doctor.doctor_id}`}>Book</Link>
      </div>
    </section>
  );
}
