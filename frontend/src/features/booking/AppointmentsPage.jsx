// The patient's appointments (pat-Appointments PAT-30, pat-AppointmentsEmpty PAT-31): Upcoming, Past
// and Cancelled tabs. "Requested" is PENDING; "Past" comes from the date (no "Completed" state, 5.5).
// "Type" is not in the ERD and is left out; the detail page and cancelling come with F12.
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { myAppointments } from '../../api/booking.js';
import Alert from '../../components/ui/Alert.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Icon from '../../components/ui/Icon.jsx';
import NameCell from '../../components/ui/NameCell.jsx';
import { formatDate } from '../../lib/format.js';

const STATUSES = {
  PENDING: { label: 'Requested', tone: 'n' },
  CONFIRMED: { label: 'Confirmed', tone: 'ok' },
  CANCELLED: { label: 'Cancelled', tone: 'g' },
};
const TABS = [
  { key: 'upcoming', label: 'Upcoming', pick: (row) => row.status !== 'CANCELLED' && !row.past },
  { key: 'past', label: 'Past', pick: (row) => row.status !== 'CANCELLED' && row.past, newestFirst: true },
  { key: 'cancelled', label: 'Cancelled', pick: (row) => row.status === 'CANCELLED', newestFirst: true },
];

export default function AppointmentsPage() {
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);
  const [params] = useSearchParams();
  const tab = TABS.find((item) => item.key === params.get('tab')) ?? TABS[0];

  useEffect(() => {
    myAppointments().then(setRows).catch(() => setFailed(true));
  }, []);

  const book = <Link className="btn bp" to="/patient/appointments/book"><Icon name="plus" />Book appointment</Link>;
  const shown = rows ? rows.filter(tab.pick) : [];
  if (tab.newestFirst) shown.reverse();

  return (
    <>
      <div className="hd">
        <h1 className="t">Appointments</h1>
        {rows?.length > 0 && <div className="row">{book}</div>}
      </div>
      {failed && <Alert tone="er" icon="alert">Could not reach ADDS. Try again.</Alert>}
      {rows?.length === 0 && (
        <EmptyState icon="calendar" title="No appointments">
          <Link className="btn bp" to="/patient/appointments/book">Book appointment</Link>
        </EmptyState>
      )}
      {rows?.length > 0 && (
        <>
          <nav className="tabs">
            {TABS.map((item) => (
              <Link key={item.key} to={item === TABS[0] ? '' : `?tab=${item.key}`} className={item === tab ? 'on' : ''}>{item.label}</Link>
            ))}
          </nav>
          {shown.length === 0 && <EmptyState icon="calendar" title={`No ${tab.label.toLowerCase()} appointments`} />}
          {shown.length > 0 && (
            <section className="sec tscroll">
              <table>
                <thead>
                  <tr><th>Date</th><th>Time</th><th>Doctor</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {shown.map((row) => {
                    const status = STATUSES[row.status];
                    return (
                      <tr key={row.appointment_id}>
                        <td>{formatDate(`${row.appointment_date}T00:00:00`)}</td>
                        <td>{row.time_slot}</td>
                        <td><NameCell name={row.doctor_name} to={`/patient/appointments/doctors/${row.doctor_id}`} /></td>
                        <td><span className={`s ${status.tone}`}><i />{status.label}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          )}
        </>
      )}
    </>
  );
}
