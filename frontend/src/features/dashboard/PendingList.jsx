// ADM-01 Pending verifications: the three oldest applications, each opening its review (F5).
import { Link } from 'react-router-dom';
import { avatarTone, initials } from '../../lib/format.js';

export default function PendingList({ doctors }) {
  return (
    <section className="sec tint-b">
      <div className="sh">
        Pending verifications
        <Link to="/admin/verifications">All →</Link>
      </div>
      {doctors.map((doctor) => (
        <div className="li" key={doctor.doctor_id}>
          <div className={`av ${avatarTone(doctor.full_name)}`}>{initials(doctor.full_name)}</div>
          <div>
            <b>{doctor.full_name}</b>
            <small>{doctor.specialization}</small>
          </div>
          <div className="x">
            <Link className="btn" to={`/admin/verifications/${doctor.doctor_id}`}>Review</Link>
          </div>
        </div>
      ))}
    </section>
  );
}
