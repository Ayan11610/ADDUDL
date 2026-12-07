// The doctor's week calendar (doc-Calendar DOC-05): Monday to Friday, one row per clinic hour (D4),
// with the week's confirmed appointments and the requests marked "Requested" (decided 7 Dec 2026).
// Each entry opens the appointment. "Availability" is not built (fixed clinic hours). On a weekend
// the next week opens, as the clinic is closed.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listAppointments } from '../../api/appointments.js';
import Alert from '../../components/ui/Alert.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { addDays, entryNote, firstWeekday, hoursOf, shortName, weekDays, weekTitle } from './calendarLabels.js';

export default function CalendarPage() {
  const [monday, setMonday] = useState(firstWeekday);
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    listAppointments().then(setRows).catch(() => setFailed(true));
  }, []);

  const days = weekDays(monday);
  const keys = new Set(days.map((day) => day.key));
  const week = (rows ?? []).filter((row) => row.status !== 'CANCELLED' && keys.has(row.appointment_date));
  const at = (key, hour) => week.filter((row) => row.appointment_date === key && Number(row.time_slot.slice(0, 2)) === hour);

  return (
    <>
      <div className="hd">
        <div>
          <h1 className="t">Calendar</h1>
          <div className="sub">{weekTitle(days)}</div>
        </div>
        <div className="row">
          <button type="button" className="btn bi" aria-label="Previous week" onClick={() => setMonday(addDays(monday, -7))}><Icon name="arrowLeft" /></button>
          <button type="button" className="btn bi" aria-label="Next week" onClick={() => setMonday(addDays(monday, 7))}><Icon name="arrowRight" /></button>
        </div>
      </div>
      {failed && <Alert tone="er" icon="alert">Could not reach ADDS. Try again.</Alert>}
      <section className="sec tscroll">
        <div className="wk">
          <div />
          {days.map((day) => <div className="wk-day" key={day.key}>{day.label}</div>)}
          {hoursOf(week).map((hour) => (
            <div className="wk-row" key={hour}>
              <div className="mu wk-hour">{`${String(hour).padStart(2, '0')}:00`}</div>
              {days.map((day) => (
                <div className="wk-cell" key={day.key}>
                  {at(day.key, hour).map((row) => (
                    <Link key={row.appointment_id} className={row.status === 'PENDING' ? 'wk-ev rq' : 'wk-ev'} to={`/doctor/appointments/${row.appointment_id}`}>
                      <span>{shortName(row.patient_name)}</span>
                      {entryNote(row) && <small>{entryNote(row)}</small>}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
