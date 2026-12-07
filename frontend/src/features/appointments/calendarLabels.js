// Dates and labels of the doctor's week calendar (doc-Calendar DOC-05). Days are local calendar
// days, keyed "2026-11-24" like the API's appointment dates.
import { dayKey } from '../booking/bookingLabels.js';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// Clinic hours (D4: 09:00 to 17:00, the last slot at 16:30). An appointment outside them (if the
// hours change later) still gets its own row.
const FIRST_HOUR = 9;
const LAST_HOUR = 16;

export function addDays(date, count) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + count);
}

// Monday of this week, or of next week on a Saturday or Sunday.
export function firstWeekday() {
  const today = new Date();
  const fromMonday = (today.getDay() + 6) % 7;
  return addDays(today, fromMonday >= 5 ? 7 - fromMonday : -fromMonday);
}

export function weekDays(monday) {
  return DAYS.map((name, at) => {
    const date = addDays(monday, at);
    return { key: dayKey(date), date, label: `${name} ${date.getDate()}` };
  });
}

// "24 – 28 Nov 2026"; across months "29 Dec – 02 Jan 2027" as the dates read elsewhere.
export function weekTitle(days) {
  const first = days[0].date;
  const last = days[days.length - 1].date;
  const day = (date) => String(date.getDate()).padStart(2, '0');
  const start = first.getMonth() === last.getMonth()
    ? `${first.getDate()}`
    : `${day(first)} ${MONTHS[first.getMonth()]}${first.getFullYear() === last.getFullYear() ? '' : ` ${first.getFullYear()}`}`;
  const end = first.getMonth() === last.getMonth() ? `${last.getDate()}` : day(last);
  return `${start} – ${end} ${MONTHS[last.getMonth()]} ${last.getFullYear()}`;
}

export function hoursOf(rows) {
  const hours = rows.map((row) => Number(row.time_slot.slice(0, 2)));
  const first = Math.min(FIRST_HOUR, ...hours);
  const last = Math.max(LAST_HOUR, ...hours);
  return Array.from({ length: last - first + 1 }, (_, at) => first + at);
}

// "T. Mehmood", as the board writes the patient in a calendar entry.
export function shortName(name) {
  const words = name.trim().split(/\s+/);
  return words.length > 1 ? `${words[0][0]}. ${words[words.length - 1]}` : name;
}

// The small line under the name: the time when it is not on the hour, and "Requested" for a request.
export function entryNote(row) {
  return [row.time_slot.endsWith(':00') ? null : row.time_slot, row.status === 'PENDING' ? 'Requested' : null]
    .filter(Boolean)
    .join(' · ');
}
