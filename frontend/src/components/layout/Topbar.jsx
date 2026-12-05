// Top bar: "Role / Page" breadcrumb. Search and the notifications button are left out
// (no search feature in Phase 1; notifications not built).
import { useLocation } from 'react-router-dom';
import { ROLE_LABEL } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';
import { NAV_ITEMS } from './navItems.js';

export default function Topbar() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const items = NAV_ITEMS[user.role].flatMap((group) => group.items);
  const current = [...items].reverse().find((item) => pathname.startsWith(item.to));

  return (
    <header className="tb">
      <div className="ctx">
        {ROLE_LABEL[user.role]} / <b>{current?.label}</b>
      </div>
    </header>
  );
}
