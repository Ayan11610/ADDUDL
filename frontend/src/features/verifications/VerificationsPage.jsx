// VerificationsPage (adm-Verifications ADM-03, adm-VerifyHistory ADM-07; UC-04 Verify Doctor):
// title and the Pending, Approved and Rejected tabs. Each tab loads its own list.
import { NavLink, Outlet } from 'react-router-dom';

const tabClass = ({ isActive }) => (isActive ? 'on' : '');

export default function VerificationsPage() {
  return (
    <>
      <div className="hd">
        <h1 className="t">Verifications</h1>
      </div>
      <nav className="tabs">
        <NavLink to="" end className={tabClass}>Pending</NavLink>
        <NavLink to="approved" className={tabClass}>Approved</NavLink>
        <NavLink to="rejected" className={tabClass}>Rejected</NavLink>
      </nav>
      <Outlet />
    </>
  );
}
