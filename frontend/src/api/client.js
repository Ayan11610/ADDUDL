// Fetch wrapper for the FastAPI backend: base URL, the Supabase access token and the
// { detail, code } error shape (docs/CONVENTIONS.md). A request that takes longer than
// REQUEST_TIMEOUT_MS fails as a NetworkError (ERR-09); any 503 opens ERR-05 (decided 8 Dec 2026).
import { supabase } from '../auth/supabase.js';
import { NetworkError, REQUEST_TIMEOUT_MS } from '../lib/loading.js';
import { reportServerError, trackRequest } from '../lib/serverEvents.js';

// Fired when the backend refuses the session on a later request, so the app signs out
// (a blocked user's session stops working on their next request, F1).
export const SESSION_ENDED_EVENT = 'adds:session-ended';
const ENDED_NOTICES = {
  NOT_AUTHENTICATED: 'expired',
  INVALID_TOKEN: 'expired',
  ACCOUNT_BLOCKED: 'blocked',
  ACCOUNT_REJECTED: 'rejected',
};

export class ApiError extends Error {
  constructor(status, code, detail, fields = {}) {
    super(detail);
    this.status = status;
    this.code = code;
    this.detail = detail;
    this.fields = fields;
  }
}

async function send(path, token, options) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(`${import.meta.env.VITE_API_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch (error) {
    throw controller.signal.aborted ? new NetworkError('timeout') : error;
  } finally {
    clearTimeout(timer);
  }
}

async function request(path, quiet, options) {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  const response = await send(path, token, options);
  if (response.status === 503) reportServerError(503);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (token && ENDED_NOTICES[body.code] && !quiet) {
      window.dispatchEvent(new CustomEvent(SESSION_ENDED_EVENT, { detail: ENDED_NOTICES[body.code] }));
    }
    throw new ApiError(response.status, body.code, body.detail, body.fields);
  }
  return body;
}

// quiet: the caller handles a refused session itself (the login page).
export const apiFetch = (path, { quiet = false, ...options } = {}) => trackRequest(request(path, quiet, options));
