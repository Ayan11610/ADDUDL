// Sidebar (PAT-03, DOC-03, ADM-02): logo, the role's Phase 1 items with their counts, and the user
// card with log out.
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ROLE_HOME, ROLE_LABEL } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';
import { initials } from '../../lib/format.js';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import LogoutDialog from './LogoutDialog.jsx';
import { NAV_ITEMS } from './navItems.js';
import useNavBadges from './useNavBadges.js';

export default function Sidebar() {
  const { user } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);
  const badges = useNavBadges(user.role);

  return (
    <nav className="sb">
      <Link className="lg" to={ROLE_HOME[user.role]} aria-label="ADDS home">
        <Logo />
      </Link>
      {NAV_ITEMS[user.role].map(({ section, items }) => (
        <div key={section} className="sb-section">
          <div className="nh">{section}</div>
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === ROLE_HOME[user.role]}
              className={({ isActive }) => (isActive ? 'ni on' : 'ni')}
            >
              <Icon name={item.icon} />
              {item.label}
              {badges[item.badge] > 0 && <span className="c">{badges[item.badge]}</span>}
            </NavLink>
          ))}
        </div>
      ))}
      <div className="sbf">
        <div className="av">{initials(user.full_name)}</div>
        <div>
          <b>{user.full_name}</b>
          <small>{ROLE_LABEL[user.role]}</small>
        </div>
        <button type="button" className="btn bt bi sbf-out" aria-label="Log out" onClick={() => setConfirmLogout(true)}>
          <Icon name="logout" />
        </button>
      </div>
      {confirmLogout && <LogoutDialog onCancel={() => setConfirmLogout(false)} />}
    </nav>
  );
}
