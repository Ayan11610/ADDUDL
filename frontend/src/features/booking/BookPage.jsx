// Book appointment (pat-Book PAT-34; UC-06, sequence 5.4.6: bookAppointment → book →
// checkAvailability): pick a day and a free time from the fixed clinic hours (D4), give a reason
// and confirm. A slot taken meanwhile shows PAT-35; success shows PAT-36 without "Add to calendar".
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Alert from '../../components/ui/Alert.jsx';
import CenterState from '../../components/ui/CenterState.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Field from '../../components/ui/Field.jsx';
import { parseDay, weekdayDate } from './bookingLabels.js';
import MonthCalendar from './MonthCalendar.jsx';
import useBooking from './useBooking.js';

const monthOf = (date) => ({ year: date.getFullYear(), month: date.getMonth() });
const index = ({ year, month }) => year * 12 + month;

export default function BookPage() {
  const { doctorId } = useParams();
  const booking = useBooking(doctorId);
  const [view, setView] = useState(null);

  useEffect(() => {
    if (booking.day && !view) setView(monthOf(parseDay(booking.day)));
  }, [booking.day, view]);

  if (booking.failed) return <Alert tone="er" icon="alert">{booking.failed}</Alert>;
  if (booking.booked) {
    const { appointment_date: date, time_slot: time, doctor_name: name } = booking.booked;
    return (
      <CenterState tone="ok" icon="check" title="Appointment requested" text={`${weekdayDate(date)} · ${time} · ${name}`}>
        <Link className="btn" to="/patient/appointments">View appointment</Link>
      </CenterState>
    );
  }
  if (!booking.doctor || !booking.days) return null;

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

  const shown = view ?? monthOf(parseDay(booking.day));
  return (
    <>
      {header}
      {booking.alert && <Alert tone="er" icon="alert">{booking.alert}</Alert>}
      <div className="g2">
        <MonthCalendar
          view={shown}
          onView={setView}
          canBack={index(shown) > index(monthOf(booking.firstDay))}
          canForward={index(shown) < index(monthOf(booking.lastDay))}
          isOpen={booking.isOpen}
          selected={booking.day}
          onSelect={booking.chooseDay}
        />
        <div className="book-side">
          <section className="sec">
            <div className="sh">Time</div>
            <div className="times">
              {booking.slots.map((slot) => (
                <button
                  type="button"
                  key={slot.time}
                  className={['chip', slot.time === booking.time ? 'on' : '', slot.free ? '' : 'taken'].join(' ').trim()}
                  disabled={!slot.free}
                  aria-pressed={slot.time === booking.time}
                  onClick={() => booking.setTime(slot.time)}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </section>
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
        </div>
      </div>
    </>
  );
}
