// Doctor verification (UC-04 Verify Doctor, sequence 5.4.4): the admin's application list, one
// application, and the decision (verifyDoctor). Admin only; the backend checks the role.
import { apiFetch } from './client.js';

export const listApplications = (status) => apiFetch(`/admin/verifications?status=${status}`);

export const getApplication = (doctorId) => apiFetch(`/admin/doctors/${doctorId}`);

export const approveDoctor = (doctorId) => apiFetch(`/admin/doctors/${doctorId}/verify`, { method: 'POST' });

export const rejectDoctor = (doctorId) => apiFetch(`/admin/doctors/${doctorId}/reject`, { method: 'POST' });
