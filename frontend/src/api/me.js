// The signed-in user's account (GET /me): role and status, used to route after login (UC-01).
import { apiFetch } from './client.js';

export const getMe = (options) => apiFetch('/me', options);
