// Sign-in flow of sequence 5.4.1: Supabase checks the credentials, then the backend identifies the
// role and checks the account status (GET /me). Every failure becomes one login notice key; a
// network failure or timeout becomes 'network', so the login never waits forever.
import { getMe } from '../api/me.js';
import { isNetworkFailure, withTimeout } from '../lib/loading.js';
import { setRemember, supabase } from './supabase.js';

const ACCOUNT_NOTICES = {
  ACCOUNT_REJECTED: 'rejected',
  ACCOUNT_BLOCKED: 'blocked',
};

function supabaseNotice(error) {
  if (error.name === 'AuthRetryableFetchError' || error.status === 0) return 'network';
  if (error.code === 'email_not_confirmed') return 'unverified';
  // Blocked users are also banned in Supabase (F6), so Supabase refuses them before the backend.
  if (error.code === 'user_banned') return 'blocked';
  if (error.status === 429) return 'locked';
  return 'invalid';
}

// onAccepted runs once Supabase accepts the credentials (the app then shows its loader).
export default async function signIn({ email, password, remember, adminOnly, onAccepted }) {
  setRemember(remember);
  let error;
  try {
    ({ error } = await withTimeout(supabase.auth.signInWithPassword({ email, password })));
  } catch {
    return { notice: 'network' };
  }
  if (error) return { notice: supabaseNotice(error) };
  onAccepted();

  try {
    const user = await withTimeout(getMe({ quiet: true }));
    // AUTH-07: only ADMIN accounts get in through the admin console; others see the neutral error.
    if (adminOnly && user.role !== 'ADMIN') throw new Error('not an admin');
    return { user };
  } catch (failure) {
    await supabase.auth.signOut({ scope: 'local' });
    if (isNetworkFailure(failure)) return { notice: 'network' };
    const notice = ACCOUNT_NOTICES[failure.code];
    return { notice: notice && !adminOnly ? notice : 'invalid' };
  }
}
