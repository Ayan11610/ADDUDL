// Display text for appointments: the status chips ("Requested" is PENDING, as the boards write it)
// and the dates of the detail and reschedule pages.
import { parseDay, weekdayDate } from '../booking/bookingLabels.js';

const STATUSES = {
  PENDING: { label: 'Requested', tone: 'n' },
  CONFIRMED: { label: 'Confirmed', tone: 'ok' },
  CANCELLED: { label: 'Cancelled', tone: 'g' },
};

export const statusOf = (status) => STATUSES[status];

// "Fri 28 Nov 2026" (PAT-37, DOC-07).
export const longDate = (text) => `${weekdayDate(text)} ${parseDay(text).getFullYear()}`;

// Error messages the backend sends for a refused change are shown as they are; anything else is a
// connection problem.
export const failureText = (error) => error.detail ?? 'Could not reach ADDS. Try again.';
