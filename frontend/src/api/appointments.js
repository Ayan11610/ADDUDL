// Appointments (UC-06, SFR-012; sequence 5.4.6): the caller's list and detail, the doctor's
// confirm, and the patient's cancel and reschedule (D5).
import { apiFetch } from './client.js';

const path = (appointmentId) => `/appointments/${encodeURIComponent(appointmentId)}`;

export const listAppointments = () => apiFetch('/appointments');

export const appointmentDetail = (appointmentId) => apiFetch(path(appointmentId));

export const confirmAppointment = (appointmentId) => apiFetch(`${path(appointmentId)}/confirm`, { method: 'POST' });

export const cancelAppointment = (appointmentId) => apiFetch(`${path(appointmentId)}/cancel`, { method: 'POST' });

export const rescheduleAppointment = (appointmentId, slot) => apiFetch(`${path(appointmentId)}/reschedule`, {
  method: 'POST',
  body: JSON.stringify(slot),
});
