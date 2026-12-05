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

// Small avatar colour (.a0 to .a2 in the boards' tables), fixed per name so it never changes.
export function avatarTone(name) {
  return `a${[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 3}`;
}
