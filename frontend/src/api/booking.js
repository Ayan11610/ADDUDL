// Find a doctor and booking (UC-06, SFR-012): doctors, their profile and slots, a booking and the
// patient's appointments.
import { apiFetch } from './client.js';

export function listDoctors({ search, specialization }) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('q', search.trim());
  if (specialization) params.set('specialization', specialization);
  const query = params.toString();
  return apiFetch(`/doctors${query ? `?${query}` : ''}`);
}

export const specializations = () => apiFetch('/doctors/specializations');

export const doctorProfile = (doctorId) => apiFetch(`/doctors/${encodeURIComponent(doctorId)}`);

export const doctorSlots = (doctorId) => apiFetch(`/doctors/${encodeURIComponent(doctorId)}/slots`);

export const bookAppointment = (booking) => apiFetch('/appointments', { method: 'POST', body: JSON.stringify(booking) });

export const myAppointments = () => apiFetch('/appointments');
