// Reschedule (pat-Reschedule PAT-38; UC-06, D5 decided 7 Dec 2026): a new day and time with the
// same doctor. The backend cancels the old appointment and books the new slot as a request in one
// step, so the doctor accepts it again (state machine 5.5 has no "rescheduled" state). Afterwards the
// new appointment opens. Leaving with a new time chosen asks first (cmp-Dialogs2, decided 8 Dec 2026).
import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { refreshNavBadges } from '../../components/layout/useNavBadges.js';
import Alert from '../../components/ui/Alert.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import PageState from '../../components/ui/PageState.jsx';
import UnsavedChanges from '../../components/ui/UnsavedChanges.jsx';
import useToast from '../../hooks/useToast.js';
import { leaveFreely } from '../../lib/leaving.js';
import { weekdayDate } from '../booking/bookingLabels.js';
import SlotPicker from '../booking/SlotPicker.jsx';
import useReschedule from './useReschedule.js';

export default function ReschedulePage() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const move = useReschedule(appointmentId);

  useEffect(() => {
    if (!move.moved) return;
    showToast('Changes saved');
    refreshNavBadges();
    leaveFreely();
    navigate(`/patient/appointments/${move.moved.appointment_id}`, { replace: true });
  }, [move.moved, navigate, showToast]);

  const { appointment } = move;
  if (move.error || !appointment || (!move.days && appointment.status !== 'CANCELLED' && !appointment.past)) {
    const back = { to: '/patient/appointments', label: 'Back to appointments' };
    return <PageState error={move.error} onRetry={move.retry} skeleton="detail" back={back} />;
  }

  const header = (
    <div className="hd">
      <div>
        <div className="bc"><Link to={`/patient/appointments/${appointmentId}`}>Appointments</Link> /</div>
        <h1 className="t">Reschedule</h1>
        <div className="sub">Current: {weekdayDate(appointment.appointment_date)} · {appointment.time_slot}</div>
      </div>
    </div>
  );
  if (appointment.status === 'CANCELLED' || appointment.past) {
    return <>{header}<Alert tone="er" icon="alert">This appointment can no longer be moved.</Alert></>;
  }
  if (!move.day) {
    return <>{header}<EmptyState icon="calendar" title="No free slots right now. Try again later." /></>;
  }

  return (
    <>
      {header}
      <UnsavedChanges when={Boolean(move.time)} />
      {move.alert && <Alert tone="er" icon="alert">{move.alert}</Alert>}
      <SlotPicker days={move.days} day={move.day} onDay={move.chooseDay} time={move.time} onTime={move.setTime}>
        <button type="button" className="btn bp bk" disabled={!move.time || move.busy} onClick={move.confirm}>
          Confirm new time
        </button>
      </SlotPicker>
    </>
  );
}
