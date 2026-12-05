// Display helpers shared by screens.

// Avatar initials: the first letters of the first two words of a name ("Ahmed Raza" → "AR").
export function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
