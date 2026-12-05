// PendingPage (doc-Pending, DOC-02): the only page a doctor waiting for admin approval sees after
// login (decided 5 Dec 2026). "Submitted" is the registration date (created_at).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../../auth/useAuth.js';
import LogoutDialog from '../../components/layout/LogoutDialog.jsx';
import Icon from '../../components/ui/Icon.jsx';
import Logo from '../../components/ui/Logo.jsx';
import { formatDate, initials } from '../../lib/format.js';

export default function PendingPage() {
  const { user } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);

  return (
    <div className="err">
      <header className="tb err-top">
        <Link className="lg" to="/doctor" aria-label="ADDS home">
          <Logo />
        </Link>
        <div className="av pending-av">{initials(user.full_name)}</div>
      </header>
      <div className="err-body">
        <div className="ec">
          <div className="ei wa">
            <Icon name="clock" big />
          </div>
          <h1 className="et">Verification pending</h1>
          <div className="mu pending-date">Submitted {formatDate(user.created_at)}</div>
          <div className="row err-actions">
            <button type="button" className="btn" onClick={() => setConfirmLogout(true)}>
              <Icon name="logout" />
              Log out
            </button>
          </div>
        </div>
      </div>
      {confirmLogout && <LogoutDialog onCancel={() => setConfirmLogout(false)} />}
    </div>
  );
}
