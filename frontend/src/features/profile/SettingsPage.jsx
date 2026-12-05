// SettingsPage (pat-Profile, doc-Profile boards): title and the Profile and Password tabs.
// Notifications and Privacy are not built. Admins see only their account, with no tabs: they do
// not edit it or change the password here (decided 5 Dec 2026, docs/DECISIONS.md).
import { NavLink, Outlet } from 'react-router-dom';
import useAuth from '../../auth/useAuth.js';

const tabClass = ({ isActive }) => (isActive ? 'on' : '');

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <>
      <div className="hd">
        <h1 className="t">Settings</h1>
      </div>
      {user.role !== 'ADMIN' && (
        <nav className="tabs">
          <NavLink to="" end className={tabClass}>Profile</NavLink>
          <NavLink to="password" className={tabClass}>Password</NavLink>
        </nav>
      )}
      <Outlet />
    </>
  );
}
