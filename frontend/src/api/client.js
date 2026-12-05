// Fetch wrapper for the FastAPI backend: base URL, the Supabase access token and the
// { detail, code } error shape (docs/CONVENTIONS.md).
import { supabase } from '../auth/supabase.js';

// Fired when the backend refuses the session on a later request, so the app signs out
// (a blocked user's session stops working on their next request, F1).
export const SESSION_ENDED_EVENT = 'adds:session-ended';
const ENDED_NOTICES = {
  NOT_AUTHENTICATED: 'expired',
  INVALID_TOKEN: 'expired',
  ACCOUNT_BLOCKED: 'blocked',
  ACCOUNT_PENDING: 'pending',
  ACCOUNT_REJECTED: 'rejected',
};

export class ApiError extends Error {
  constructor(status, code, detail, fields = {}) {
    super(detail);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

// quiet: the caller handles a refused session itself (the login page).
export async function apiFetch(path, { quiet = false, ...options } = {}) {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  const response = await fetch(`${import.meta.env.VITE_API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (token && ENDED_NOTICES[body.code] && !quiet) {
      window.dispatchEvent(new CustomEvent(SESSION_ENDED_EVENT, { detail: ENDED_NOTICES[body.code] }));
    }
    throw new ApiError(response.status, body.code, body.detail, body.fields);
  }
  return body;
}
