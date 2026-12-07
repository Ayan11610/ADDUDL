// The doctor's appointments (doc-Requests DOC-04, doc-RequestsEmpty DOC-09, doc-Appointments DOC-06):
// Requests (PENDING, with "Accept" = confirmAppointment, sequence 5.4.6), Upcoming (CONFIRMED) and
// Past (from the date). "Decline" is not built (no such transition in 5.5) and "Type" is not in the
// ERD. The tabs stay above "No pending requests", as on the verifications page (decided 5 Dec 2026).
import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { confirmAppointment, listAppointments } from '../../api/appointments.js';
import { refreshNavBadges } from '../../components/layout/useNavBadges.js';
import Alert from '../../components/ui/Alert.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import NameCell from '../../components/ui/NameCell.jsx';
import useToast from '../../hooks/useToast.js';
import { formatDate } from '../../lib/format.js';
import { failureText, statusOf } from './appointmentLabels.js';

const TABS = [
  { key: 'requests', label: 'Requests', title: 'Requests', empty: 'No pending requests', pick: (row) => row.status === 'PENDING' && !row.past },
  { key: 'upcoming', label: 'Upcoming', title: 'Appointments', empty: 'No upcoming appointments', pick: (row) => row.status === 'CONFIRMED' && !row.past },
  { key: 'past', label: 'Past', title: 'Appointments', empty: 'No past appointments', pick: (row) => row.status !== 'CANCELLED' && row.past, newestFirst: true },
];

export default function DoctorAppointmentsPage() {
  const showToast = useToast();
  const [rows, setRows] = useState(null);
  const [failure, setFailure] = useState(null);
  const [busy, setBusy] = useState(null);
  const [params] = useSearchParams();
  const tab = TABS.find((item) => item.key === params.get('tab')) ?? TABS[0];

  const load = useCallback(() => listAppointments()
    .then(setRows)
    .catch(() => setFailure('Could not reach ADDS. Try again.')), []);

  useEffect(() => {
    load();
  }, [load]);

  const accept = async (appointmentId) => {
    setBusy(appointmentId);
    setFailure(null);
    try {
      await confirmAppointment(appointmentId);
      showToast('Changes saved');
      refreshNavBadges();
    } catch (error) {
      setFailure(failureText(error));
    }
    setBusy(null);
    load();
  };

  const shown = rows ? rows.filter(tab.pick) : [];
  if (tab.newestFirst) shown.reverse();
  const requests = tab.key === 'requests';

  return (
    <>
      <div className="hd">
        <h1 className="t">{tab.title}</h1>
      </div>
      {failure && <Alert tone="er" icon="alert">{failure}</Alert>}
      {rows && (
        <nav className="tabs">
          {TABS.map((item) => (
            <Link key={item.key} to={item === TABS[0] ? '' : `?tab=${item.key}`} className={item === tab ? 'on' : ''}>{item.label}</Link>
          ))}
        </nav>
      )}
      {rows && shown.length === 0 && <EmptyState icon={requests ? 'inbox' : 'calendar'} title={tab.empty} />}
      {shown.length > 0 && (
        <section className="sec tscroll">
          <table>
            <thead>
              <tr>
                <th>Patient</th><th>Date</th><th>Time</th>
                {requests ? <th aria-label="Actions" /> : <th>Status</th>}
              </tr>
            </thead>
            <tbody>
              {shown.map((row) => {
                const status = statusOf(row.status);
                return (
                  <tr key={row.appointment_id}>
                    <td><NameCell name={row.patient_name} to={`/doctor/appointments/${row.appointment_id}`} /></td>
                    <td>{formatDate(`${row.appointment_date}T00:00:00`)}</td>
                    <td>{row.time_slot}</td>
                    <td>
                      {requests
                        ? <button type="button" className="btn bp" disabled={busy !== null} onClick={() => accept(row.appointment_id)}>Accept</button>
                        : <span className={`s ${status.tone}`}><i />{status.label}</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}
    </>
  );
}
