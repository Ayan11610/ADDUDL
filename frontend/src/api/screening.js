// Cognitive screening (UC-05, SFR-004, SFR-005): the questionnaire, a submission and saved results.
import { apiFetch } from './client.js';

export const getQuestionnaire = () => apiFetch('/screening/questionnaire');

export const submitScreening = (body) => apiFetch('/screening/submit', {
  method: 'POST',
  body: JSON.stringify(body),
});

export const screeningHistory = () => apiFetch('/screening/history');

export const getScreening = (screeningId) => apiFetch(`/screening/${encodeURIComponent(screeningId)}`);
