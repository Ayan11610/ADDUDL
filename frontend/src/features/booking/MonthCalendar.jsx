// Month calendar of the booking board (pat-Book PAT-34): weeks start on Monday; only days with a free
// slot can be chosen; the chosen day is filled. The arrows move between the months of the booking
// window (no board shows them; the window can span two months).
import Icon from '../../components/ui/Icon.jsx';
import { dayKey, monthTitle } from './bookingLabels.js';

const HEADS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function monthCells(year, month) {
  const first = new Date(year, month, 1);
  const blanks = (first.getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  return [
    ...Array.from({ length: blanks }, () => null),
    ...Array.from({ length: count }, (_, at) => new Date(year, month, at + 1)),
  ];
}

export default function MonthCalendar({ view, onView, canBack, canForward, isOpen, selected, onSelect }) {
  const shift = (step) => {
    const next = new Date(view.year, view.month + step, 1);
    onView({ year: next.getFullYear(), month: next.getMonth() });
  };

  return (
    <section className="sec">
      <div className="row cal-head">
        <div className="sh">{monthTitle(view.year, view.month)}</div>
        <div className="row">
          <button type="button" className="btn bi" aria-label="Previous month" disabled={!canBack} onClick={() => shift(-1)}><Icon name="arrowLeft" /></button>
          <button type="button" className="btn bi" aria-label="Next month" disabled={!canForward} onClick={() => shift(1)}><Icon name="arrowRight" /></button>
        </div>
      </div>
      <div className="cal">
        {HEADS.map((head, at) => <span className="mu cal-dow" key={`${head}${at}`}>{head}</span>)}
        {monthCells(view.year, view.month).map((date, at) => {
          if (!date) return <span key={`blank${at}`} />;
          const key = dayKey(date);
          return (
            <button
              type="button"
              key={key}
              className={key === selected ? 'cal-day on' : 'cal-day'}
              disabled={!isOpen(key)}
              aria-pressed={key === selected}
              onClick={() => onSelect(key)}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </section>
  );
}
