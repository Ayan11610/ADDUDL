// Upcoming appointments (pat-Dashboard) and the doctor's Today list (doc-Dashboard): avatar or
// time, the other person's name, the date or time, and the status chip. "All →" / "Calendar →"
// open the Appointments page and the doctor's calendar.
import { Link } from 'react-router-dom';
import { formatDayMonth, initials } from '../../lib/format.js';
import AppointmentChip from './AppointmentChip.jsx';

export default function UpcomingList({ title, link, linkLabel, rows, showTime = false }) {
  return (
    <section className="sec tint-b">
      <div className="sh">
        {title}
        <Link to={link}>{linkLabel} →</Link>
      </div>
      {rows.map((row) => (
        <div className="li" key={row.appointment_id}>
          {showTime ? <b className="time">{row.time_slot}</b> : <div className="av">{initials(row.name)}</div>}
          <div>
            <b>{row.name}</b>
            {!showTime && <small>{formatDayMonth(row.appointment_date)} · {row.time_slot}</small>}
          </div>
          <div className="x"><AppointmentChip status={row.status} /></div>
        </div>
      ))}
    </section>
  );
}
