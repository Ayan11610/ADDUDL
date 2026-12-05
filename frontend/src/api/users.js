// Manage users (UC-04 View User Details and Update Account Status, sequence 5.4.4): the admin's
// list of patients or doctors, one user, and the status change. Admin only; the backend checks it.
import { apiFetch } from './client.js';

export function viewUsers({ role, status, search, page }) {
  const query = new URLSearchParams({ role, page });
  if (status) query.set('status', status);
  if (search) query.set('search', search);
  return apiFetch(`/admin/users?${query}`);
}

export const viewUserDetails = (userId) => apiFetch(`/admin/users/${userId}`);

// updateAccountStatus(userId, status): Blocked or Active only (ADM-12).
export const updateAccountStatus = (userId, status) =>
  apiFetch(`/admin/users/${userId}/${status === 'BLOCKED' ? 'block' : 'activate'}`, { method: 'POST' });
