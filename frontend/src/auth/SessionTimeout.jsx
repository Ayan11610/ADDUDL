// ERR-19 session warning and AUTH-23 timeout, shown inside the signed-in app frame.
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Dialog from '../components/ui/Dialog.jsx';
import useIdleTimer from '../hooks/useIdleTimer.js';
import useAuth from './useAuth.js';

function formatTime(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export default function SessionTimeout() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  // Navigate before signing out, so the page guard does not redirect first (see LogoutDialog).
  const expire = useCallback(() => {
    navigate('/login', { replace: true, state: { notice: 'expired' } });
    signOut();
  }, [signOut, navigate]);

  const { warning, secondsLeft, stay } = useIdleTimer(expire);
  if (!warning) return null;

  const logOut = () => {
    navigate('/logged-out', { replace: true });
    signOut();
  };

  return (
    <Dialog title="Session expiring" text={`Logging out in ${formatTime(secondsLeft)}`}>
      <button type="button" className="btn" onClick={logOut}>Log out</button>
      <button type="button" className="btn bp" onClick={stay}>Stay logged in</button>
    </Dialog>
  );
}
