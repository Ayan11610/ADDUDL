// Day and time picker of the booking boards (pat-Book PAT-34, pat-Reschedule PAT-38): the month
// calendar on the left, the free times of the chosen day and the page's own fields and button on
// the right. Taken times show struck out.
import { useEffect, useState } from 'react';
import { parseDay } from './bookingLabels.js';
import MonthCalendar from './MonthCalendar.jsx';

const monthOf = (date) => ({ year: date.getFullYear(), month: date.getMonth() });
const index = ({ year, month }) => year * 12 + month;

export default function SlotPicker({ days, day, onDay, time, onTime, children }) {
  const [view, setView] = useState(null);

  useEffect(() => {
    if (day && !view) setView(monthOf(parseDay(day)));
  }, [day, view]);

  const slotsOf = (key) => days.find((row) => row.date === key)?.slots ?? [];
  const shown = view ?? monthOf(parseDay(day));
  const first = monthOf(parseDay(days[0].date));
  const last = monthOf(parseDay(days[days.length - 1].date));

  return (
    <div className="g2">
      <MonthCalendar
        view={shown}
        onView={setView}
        canBack={index(shown) > index(first)}
        canForward={index(shown) < index(last)}
        isOpen={(key) => slotsOf(key).some((slot) => slot.free)}
        selected={day}
        onSelect={onDay}
      />
      <div className="book-side">
        <section className="sec">
          <div className="sh">Time</div>
          <div className="times">
            {slotsOf(day).map((slot) => (
              <button
                type="button"
                key={slot.time}
                className={['chip', slot.time === time ? 'on' : '', slot.free ? '' : 'taken'].join(' ').trim()}
                disabled={!slot.free}
                aria-pressed={slot.time === time}
                onClick={() => onTime(slot.time)}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </section>
        {children}
      </div>
    </div>
  );
}
