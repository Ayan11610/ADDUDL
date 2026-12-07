// A doctor's patients (SRDS 2.4; DOC-10, DOC-12): the list with search and paging, and one profile.
import { apiFetch } from './client.js';

export function listPatients({ search, page }) {
  const params = new URLSearchParams({ page: String(page) });
  if (search.trim()) params.set('q', search.trim());
  return apiFetch(`/patients?${params}`);
}

export const patientProfile = (patientId) => apiFetch(`/patients/${encodeURIComponent(patientId)}`);
