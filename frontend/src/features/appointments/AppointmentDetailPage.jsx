// Appointment detail (pat-Appointment PAT-37, doc-Appointment DOC-07; UC-06, sequence 5.4.6).
// Patients cancel (after "Cancel appointment?", cmp-Dialogs1) and reschedule (D5) an appointment
// that is not cancelled or past. Doctors accept a request here too (decided 7 Dec 2026); they never
// cancel (state machine 5.5), and "Open case" is 8th semester. "Type" is not in the ERD.
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { appointmentDetail, cancelAppointment, confirmAppointment } from '../../api/appointments.js';
import { refreshNavBadges } from '../../components/layout/useNavBadges.js';
import Alert from '../../components/ui/Alert.jsx';
import Dialog from '../../components/ui/Dialog.jsx';
import PageState from '../../components/ui/PageState.jsx';
import usePageData from '../../hooks/usePageData.js';
import useToast from '../../hooks/useToast.js';
import { formatDate } from '../../lib/format.js';
import { weekdayDate } from '../booking/bookingLabels.js';
import { failureText, longDate, statusOf } from './appointmentLabels.js';
import LinkedCard from './LinkedCard.jsx';

// The doctor's "With": the patient opens their profile (F13) once they are the doctor's (D11), which
// is when the backend sends the Linked card.
function PatientName({ appointment }) {
  const text = `${appointment.patient_name} · ${appointment.patient_id}`;
  return appointment.linked ? <Link to={`/doctor/patients/${appointment.patient_id}`}>{text}</Link> : text;
}

export default function AppointmentDetailPage({ area }) {
  const { appointmentId } = useParams();
  const showToast = useToast();
  const { data: appointment, error, reload } = usePageData(() => appointmentDetail(appointmentId), [appointmentId]);
  const [failure, setFailure] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [busy, setBusy] = useState(false);

  const change = async (action) => {
    setBusy(true);
    setFailure(null);
    try {
      await action(appointmentId);
      showToast('Changes saved');
      refreshNavBadges();
    } catch (error) {
      setFailure(failureText(error));
    }
    setCancelling(false);
    setBusy(false);
    reload();
  };

  if (error || !appointment) {
    const back = { to: `/${area}/appointments`, label: 'Back to appointments' };
    return <PageState error={error} onRetry={reload} skeleton="detail" back={back} />;
  }
  const open = appointment.status !== 'CANCELLED' && !appointment.past;
  const status = statusOf(appointment.status);
  const patient = area === 'patient';

  return (
    <>
      <div className="hd">
        <div>
          <div className="bc"><Link to={`/${area}/appointments`}>Appointments</Link> /</div>
          <h1 className="t">Appointment · {formatDate(`${appointment.appointment_date}T00:00:00`)}</h1>
        </div>
        {open && patient && (
          <div className="row">
            <button type="button" className="btn bd" onClick={() => setCancelling(true)}>Cancel</button>
            <Link className="btn bp" to="reschedule">Reschedule</Link>
          </div>
        )}
        {open && !patient && appointment.status === 'PENDING' && (
          <div className="row">
            <button type="button" className="btn bp" disabled={busy} onClick={() => change(confirmAppointment)}>Accept</button>
          </div>
        )}
      </div>
      {failure && <Alert tone="er" icon="alert">{failure}</Alert>}
      <div className="g2">
        <section className="sec">
          <div className="sh">Details</div>
          <div className="kv">
            <span>With</span>
            <div>{patient ? appointment.doctor_name : <PatientName appointment={appointment} />}</div>
            <span>Date</span><div>{longDate(appointment.appointment_date)}</div>
            <span>Time</span><div>{appointment.time_slot} – {appointment.end_time}</div>
            <span>Status</span><div><span className={`s ${status.tone}`}><i />{status.label}</span></div>
            <span>Reason</span><div>{appointment.reason || '—'}</div>
          </div>
        </section>
        <LinkedCard area={area} linked={appointment.linked} />
      </div>
      {cancelling && (
        <Dialog title="Cancel appointment?" text={`${weekdayDate(appointment.appointment_date)} · ${appointment.time_slot}`}>
          <button type="button" className="btn" disabled={busy} onClick={() => setCancelling(false)}>Cancel</button>
          <button type="button" className="btn bd" disabled={busy} onClick={() => change(cancelAppointment)}>Cancel appointment</button>
        </Dialog>
      )}
    </>
  );
}
