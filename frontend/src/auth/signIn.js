// Sign-in flow of sequence 5.4.1: Supabase checks the credentials, then the backend identifies the
// role and checks the account status (GET /me). Every failure becomes one login notice key.
import { getMe } from '../api/me.js';
import { setRemember, supabase } from './supabase.js';

const ACCOUNT_NOTICES = {
  ACCOUNT_PENDING: 'pending',
  ACCOUNT_REJECTED: 'rejected',
  ACCOUNT_BLOCKED: 'blocked',
};

function supabaseNotice(error) {
  if (error.code === 'email_not_confirmed') return 'unverified';
  if (error.status === 429) return 'locked';
  return 'invalid';
}

export default async function signIn({ email, password, remember, adminOnly }) {
  setRemember(remember);
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { notice: supabaseNotice(error) };

  try {
    const user = await getMe({ quiet: true });
    // AUTH-07: only ADMIN accounts get in through the admin console; others see the neutral error.
    if (adminOnly && user.role !== 'ADMIN') throw new Error('not an admin');
    return { user };
  } catch (failure) {
    await supabase.auth.signOut({ scope: 'local' });
    const notice = ACCOUNT_NOTICES[failure.code];
    return { notice: notice && !adminOnly ? notice : 'invalid' };
  }
}
