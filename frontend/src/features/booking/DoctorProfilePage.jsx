// Doctor profile (pat-DoctorProfile PAT-33): name, specialization and PMDC number (license_no), and
// the next days with free slots (D4), up to six times a day as the board lists a few. Hospital,
// experience, languages and fee are not in the ERD.
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { doctorProfile } from '../../api/booking.js';
import Alert from '../../components/ui/Alert.jsx';
import { initials } from '../../lib/format.js';
import { weekdayDate } from './bookingLabels.js';

const TIMES_SHOWN = 6;

function timesText(slots) {
  const shown = slots.slice(0, TIMES_SHOWN).map((slot) => slot.time).join(' · ');
  return slots.length > TIMES_SHOWN ? `${shown} · +${slots.length - TIMES_SHOWN} more` : shown;
}

export default function DoctorProfilePage() {
  const { doctorId } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    doctorProfile(doctorId)
      .then(setDoctor)
      .catch((failure) => setError(failure.detail ?? 'Could not reach ADDS. Try again.'));
  }, [doctorId]);

  if (error) return <Alert tone="er" icon="alert">{error}</Alert>;
  if (!doctor) return null;
  return (
    <>
      <div className="hd">
        <div className="row doc-head">
          <div className="av l">{initials(doctor.full_name)}</div>
          <div>
            <h1 className="t">{doctor.full_name}</h1>
            <div className="sub">{doctor.specialization || 'Doctor'}</div>
          </div>
        </div>
        <Link className="btn bp" to={`/patient/appointments/book/${doctor.doctor_id}`}>Book appointment</Link>
      </div>
      <div className="g2">
        <section className="sec">
          <div className="sh">About</div>
          <div className="kv">
            <span>PMDC</span><div>{doctor.license_no || '—'}</div>
          </div>
        </section>
        <section className="sec">
          <div className="sh">Next slots</div>
          {doctor.next_slots.length === 0 && <p className="mu">No free slots right now. Try again later.</p>}
          {doctor.next_slots.map((day) => (
            <div className="li" key={day.date}>
              <div>
                <b>{weekdayDate(day.date)}</b>
                <small>{timesText(day.slots)}</small>
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
