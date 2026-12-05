// The signed-in user's account: GET /me identifies the role after login (UC-01) and returns the
// profile; PATCH /me and POST /me/password are updateProfile and changePassword (UC-03).
import { apiFetch } from './client.js';

export const getMe = (options) => apiFetch('/me', options);

export const updateMe = (details) => apiFetch('/me', { method: 'PATCH', body: JSON.stringify(details) });

export const changePassword = (passwords) => apiFetch('/me/password', {
  method: 'POST',
  body: JSON.stringify(passwords),
});
