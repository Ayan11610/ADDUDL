// Display helpers shared by screens.

// Avatar initials: the first letters of the first two words of a name ("Ahmed Raza" → "AR"); a
// "Dr." title is skipped, as the boards show ("Dr. Sana Malik" → "SM").
export function initials(name) {
  return name
    .split(/\s+/)
    .filter((word) => word && !/^dr\.?$/i.test(word))
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Dates as the boards write them: "24 Nov 2026", "05 Nov 2026".
export function formatDate(value) {
  const date = new Date(value);
  return `${String(date.getDate()).padStart(2, '0')} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

// Short dates as the dashboards write them: "28 Nov". A plain "2026-11-28" is read as a calendar
// day, not as midnight UTC, so it never shifts a day.
export function formatDayMonth(value) {
  const [year, month, day] = String(value).slice(0, 10).split('-').map(Number);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(year, month - 1, day) : new Date(value);
  return `${String(date.getDate()).padStart(2, '0')} ${MONTHS[date.getMonth()]}`;
}

// Month names for charts: "Nov".
export const monthName = (value) => MONTHS[Number(String(value).slice(5, 7)) - 1];

// Last login (adm-PatientUser): "Today, 09:12", otherwise "05 Nov 2026, 09:12".
export function formatLastLogin(value) {
  const date = new Date(value);
  const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  const today = date.toDateString() === new Date().toDateString();
  return `${today ? 'Today' : formatDate(value)}, ${time}`;
}

// Small avatar colour (.a0 to .a2 in the boards' tables), fixed per name so it never changes.
export function avatarTone(name) {
  return `a${[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 3}`;
}
