// UsersPage (adm-Users ADM-08; UC-04 View User Details): title and the Patients and Doctors tabs.
// Patients and doctors are kept in separate lists, so the board's Role chip and column are left out
// (decided 5 Dec 2026).
import { NavLink, Outlet } from 'react-router-dom';

const tabClass = ({ isActive }) => (isActive ? 'on' : '');

export default function UsersPage() {
  return (
    <>
      <div className="hd">
        <h1 className="t">Users</h1>
      </div>
      <nav className="tabs">
        <NavLink to="" end className={tabClass}>Patients</NavLink>
        <NavLink to="doctors" className={tabClass}>Doctors</NavLink>
      </nav>
      <Outlet />
    </>
  );
}
