// Email verification links (UC-02): the link returns to our /email-verified page with the email in
// the query, so an expired link can ask Supabase for a new one (AUTH-16b, AUTH-15).
import { supabase } from './supabase.js';

export function verifiedPageUrl(email) {
  return `${window.location.origin}/email-verified?${new URLSearchParams({ email })}`;
}

export async function resendVerification(email) {
  const { error } = await supabase.auth.resend({
    type: 'signup',
    email,
    options: { emailRedirectTo: verifiedPageUrl(email) },
  });
  return !error;
}
