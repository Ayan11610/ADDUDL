// Book appointment (pat-Book PAT-34; UC-06, sequence 5.4.6: bookAppointment → book →
// checkAvailability): pick a day and a free time from the fixed clinic hours (D4), give a reason
// and confirm. A slot taken meanwhile shows PAT-35; success shows PAT-36 without "Add to calendar".
// Leaving with a time chosen or a reason typed asks first (cmp-Dialogs2, decided 8 Dec 2026).
import { Link, useParams } from 'react-router-dom';
import Alert from '../../components/ui/Alert.jsx';
import CenterState from '../../components/ui/CenterState.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Field from '../../components/ui/Field.jsx';
import PageState from '../../components/ui/PageState.jsx';
import UnsavedChanges from '../../components/ui/UnsavedChanges.jsx';
import { weekdayDate } from './bookingLabels.js';
import SlotPicker from './SlotPicker.jsx';
import useBooking from './useBooking.js';

export default function BookPage() {
  const { doctorId } = useParams();
  const booking = useBooking(doctorId);

  if (booking.booked) {
    const { appointment_id: id, appointment_date: date, time_slot: time, doctor_name: name } = booking.booked;
    return (
      <CenterState tone="ok" icon="check" title="Appointment requested" text={`${weekdayDate(date)} · ${time} · ${name}`}>
        <Link className="btn" to={`/patient/appointments/${id}`}>View appointment</Link>
      </CenterState>
    );
  }
  if (booking.error || !booking.doctor || !booking.days) {
    const back = { to: '/patient/appointments/book', label: 'Back to doctors' };
    return <PageState error={booking.error} onRetry={booking.retry} skeleton="detail" back={back} />;
  }

  const header = (
    <div className="hd">
      <div>
        <div className="bc"><Link to="/patient/appointments/book">Appointments</Link> /</div>
        <h1 className="t">Book appointment</h1>
        <div className="sub">{booking.doctor.full_name}</div>
      </div>
    </div>
  );
  if (!booking.day) {
    return <>{header}<EmptyState icon="calendar" title="No free slots right now. Try again later." /></>;
  }

  return (
    <>
      {header}
      <UnsavedChanges when={Boolean(booking.time || booking.reason.trim())} />
      {booking.alert && <Alert tone="er" icon="alert">{booking.alert}</Alert>}
      <SlotPicker days={booking.days} day={booking.day} onDay={booking.chooseDay} time={booking.time} onTime={booking.setTime}>
        <section className="sec">
          <Field id="book-reason" label="Reason">
            <input
              id="book-reason"
              className="in"
              maxLength={500}
              placeholder="For example, memory check after screening"
              value={booking.reason}
              onChange={(event) => booking.setReason(event.target.value)}
            />
          </Field>
        </section>
        <button type="button" className="btn bp bk" disabled={!booking.time || booking.busy} onClick={booking.confirm}>
          Confirm booking
        </button>
      </SlotPicker>
    </>
  );
}
