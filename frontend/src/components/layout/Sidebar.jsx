// Sidebar (PAT-03, DOC-03, ADM-02): logo, the role's Phase 1 items with their counts, and the user
// card with log out. Hidden at phone width, where the phone bars and menu take over (CMP-22).
import { Link } from 'react-router-dom';
import { ROLE_HOME } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';
import Logo from '../ui/Logo.jsx';
import NavItem from './NavItem.jsx';
import { NAV_ITEMS } from './navItems.js';
import UserCard from './UserCard.jsx';

export default function Sidebar({ badges }) {
  const { user } = useAuth();

  return (
    <nav className="sb">
      <Link className="lg" to={ROLE_HOME[user.role]} aria-label="ADDS home">
        <Logo />
      </Link>
      {NAV_ITEMS[user.role].map(({ section, items }) => (
        <div key={section} className="sb-section">
          <div className="nh">{section}</div>
          {items.map((item) => (
            <NavItem key={item.to} item={item} count={badges[item.badge]} />
          ))}
        </div>
      ))}
      <UserCard />
    </nav>
  );
}
