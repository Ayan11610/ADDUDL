// Supabase client, used only for authentication (SRDS 3.3.4.2.1: all data goes through FastAPI).
// "Remember me" (AUTH-01) keeps the session in localStorage; otherwise it lives in sessionStorage
// and ends when the browser closes.
import { createClient } from '@supabase/supabase-js';

const REMEMBER_KEY = 'adds-remember';

function sessionStore() {
  return localStorage.getItem(REMEMBER_KEY) === '1' ? localStorage : sessionStorage;
}

const storage = {
  getItem: (key) => sessionStore().getItem(key),
  setItem: (key, value) => sessionStore().setItem(key, value),
  removeItem: (key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  },
};

export function setRemember(remember) {
  if (remember) localStorage.setItem(REMEMBER_KEY, '1');
  else localStorage.removeItem(REMEMBER_KEY);
}

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
  // detectSessionInUrl off: the email links land on our own pages, which ask the user to log in
  // (AUTH-16a) instead of signing them in silently.
  { auth: { storage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } },
);
