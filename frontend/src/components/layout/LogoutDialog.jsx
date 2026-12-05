// "Log out?" confirmation (cmp-Dialogs1, CMP: Log out); confirming shows the loader, ends the
// session and opens the login page (the logged-out screen was removed, decided 5 Dec 2026).
import useAuth from '../../auth/useAuth.js';
import Dialog from '../ui/Dialog.jsx';

export default function LogoutDialog({ onCancel }) {
  const { logOut } = useAuth();

  return (
    <Dialog title="Log out?" text="You'll need to log in again.">
      <button type="button" className="btn" onClick={onCancel}>Cancel</button>
      <button type="button" className="btn bp" onClick={logOut}>Log out</button>
    </Dialog>
  );
}
