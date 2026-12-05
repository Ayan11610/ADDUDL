// "Log out?" confirmation (cmp-Dialogs1, CMP: Log out); confirming ends the session (AUTH-22).
import { useNavigate } from 'react-router-dom';
import useAuth from '../../auth/useAuth.js';
import Dialog from '../ui/Dialog.jsx';

export default function LogoutDialog({ onCancel }) {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  // Leave the signed-in area first, so the page guard does not send the user to login instead.
  const logOut = () => {
    navigate('/logged-out', { replace: true });
    signOut();
  };

  return (
    <Dialog title="Log out?" text="You'll need to log in again.">
      <button type="button" className="btn" onClick={onCancel}>Cancel</button>
      <button type="button" className="btn bp" onClick={logOut}>Log out</button>
    </Dialog>
  );
}
