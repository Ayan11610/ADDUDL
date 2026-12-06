// Phone bottom bar (CMP-22): the role's main items, then "More", which opens the phone menu.
import { NavLink } from 'react-router-dom';
import { ROLE_HOME } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';
import Icon from '../ui/Icon.jsx';
import { TAB_ITEMS } from './navItems.js';

export default function TabBar({ badges, onMore }) {
  const { user } = useAuth();

  return (
    <nav className="tabbar" aria-label="Main">
      {TAB_ITEMS[user.role].map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === ROLE_HOME[user.role]}
          className={({ isActive }) => (isActive ? 'tab on' : 'tab')}
        >
          <span className="tab-icon">
            <Icon name={item.icon} />
            {badges[item.badge] > 0 && <span className="c">{badges[item.badge]}</span>}
          </span>
          {item.label}
        </NavLink>
      ))}
      <button type="button" className="tab" onClick={onMore}>
        <span className="tab-icon">
          <Icon name="menu" />
        </span>
        More
      </button>
    </nav>
  );
}
