// Forgot password (UC-01, sequence 5.4.1 and class diagram 5.3: resetPassword(email) → reset link
// sent). Supabase sends the "Reset your password" email; its link returns to /reset-password with
// the recovery tokens in the URL fragment, or with an error when the link is expired or used (AUTH-21).
import { supabase } from './supabase.js';

export async function resetPassword(email) {
  // AUTH-18 is the same whatever happens, so an unknown email is never revealed.
  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });
}

export function readRecoveryLink() {
  const fragment = new URLSearchParams(window.location.hash.slice(1));
  if (fragment.get('type') !== 'recovery' || !fragment.get('access_token')) return null;
  return { access_token: fragment.get('access_token'), refresh_token: fragment.get('refresh_token') };
}

export function clearRecoveryLink() {
  window.history.replaceState(null, '', window.location.pathname);
}

// The recovery session is opened only to set the password, then closed: the user logs in
// with the new password (AUTH-20). Returns null, 'same' or 'expired'.
export async function setNewPassword(link, password) {
  const { error: sessionError } = await supabase.auth.setSession(link);
  if (sessionError) return 'expired';
  const { error } = await supabase.auth.updateUser({ password });
  await supabase.auth.signOut({ scope: 'local' });
  if (!error) return null;
  return error.code === 'same_password' ? 'same' : 'expired';
}
