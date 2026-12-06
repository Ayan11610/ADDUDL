// User card with log out (PAT-03 sidebar footer), also at the foot of the phone menu
// (decided 6 Dec 2026). Log out asks first.
import { useState } from 'react';
import { ROLE_LABEL } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';
import { initials } from '../../lib/format.js';
import Icon from '../ui/Icon.jsx';
import LogoutDialog from './LogoutDialog.jsx';

export default function UserCard() {
  const { user } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);

  return (
    <div className="sbf">
      <div className="av">{initials(user.full_name)}</div>
      <div>
        <b>{user.full_name}</b>
        <small>{ROLE_LABEL[user.role]}</small>
      </div>
      <button type="button" className="btn bt bi sbf-out" aria-label="Log out" onClick={() => setConfirmLogout(true)}>
        <Icon name="logout" />
      </button>
      {confirmLogout && <LogoutDialog onCancel={() => setConfirmLogout(false)} />}
    </div>
  );
}
