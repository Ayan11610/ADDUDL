// Top bar: "Role / Page" breadcrumb. At phone width it shows the logo and the menu button instead
// (CMP-22). Search and the notifications button are left out (no search feature in Phase 1;
// notifications not built).
import { Link, useLocation } from 'react-router-dom';
import { ROLE_HOME, ROLE_LABEL } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import { NAV_ITEMS } from './navItems.js';

export default function Topbar({ onMenu }) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const items = NAV_ITEMS[user.role].flatMap((group) => group.items);
  const current = [...items].reverse().find((item) => pathname.startsWith(item.to));

  return (
    <header className="tb">
      <div className="ctx">
        {ROLE_LABEL[user.role]} / <b>{current?.label}</b>
      </div>
      <Link className="lg tb-logo" to={ROLE_HOME[user.role]} aria-label="ADDS home">
        <Logo />
      </Link>
      <button type="button" className="ib tb-menu" aria-label="Open menu" onClick={onMenu}>
        <Icon name="menu" />
      </button>
    </header>
  );
}
