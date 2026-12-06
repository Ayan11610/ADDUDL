// One navigation link with its icon and count, shared by the sidebar and the phone menu.
import { NavLink } from 'react-router-dom';
import { ROLE_HOME } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';
import Icon from '../ui/Icon.jsx';

export default function NavItem({ item, count, onClick }) {
  const { user } = useAuth();

  return (
    <NavLink
      to={item.to}
      end={item.to === ROLE_HOME[user.role]}
      className={({ isActive }) => (isActive ? 'ni on' : 'ni')}
      onClick={onClick}
    >
      <Icon name={item.icon} />
      {item.label}
      {count > 0 && <span className="c">{count}</span>}
    </NavLink>
  );
}
