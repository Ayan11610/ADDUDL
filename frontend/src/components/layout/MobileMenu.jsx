// Phone menu (CMP-22): full-screen list of the role's Phase 1 items. Adds a close button and the
// user card with log out, which the board leaves out (decided 6 Dec 2026). Escape or choosing an
// item closes it.
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ROLE_HOME } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import NavItem from './NavItem.jsx';
import { NAV_ITEMS } from './navItems.js';
import UserCard from './UserCard.jsx';

export default function MobileMenu({ badges, onClose }) {
  const { user } = useAuth();

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="drw" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="drw-head">
        <Link className="lg" to={ROLE_HOME[user.role]} aria-label="ADDS home" onClick={onClose}>
          <Logo />
        </Link>
        <button type="button" className="ib" aria-label="Close menu" onClick={onClose} autoFocus>
          <Icon name="x" />
        </button>
      </div>
      {NAV_ITEMS[user.role].flatMap(({ items }) => items).map((item) => (
        <NavItem key={item.to} item={item} count={badges[item.badge]} onClick={onClose} />
      ))}
      <UserCard />
    </div>
  );
}
