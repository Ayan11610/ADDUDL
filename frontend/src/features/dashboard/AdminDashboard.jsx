// AdminDashboard (adm-Dashboard ADM-01; SRDS 2.4, SFR-020): Users (patients and doctors, with new
// ones this week), Doctors (approved) and Pending verifications tiles, Scans per month and the
// Pending verifications list. "Scans analysed" is 8th-semester and left out.
import { adminDashboard } from '../../api/dashboard.js';
import LoadState from './LoadState.jsx';
import PendingList from './PendingList.jsx';
import ScansChart from './ScansChart.jsx';
import StatTile from './StatTile.jsx';
import useDashboard from './useDashboard.js';

const count = (value) => value.toLocaleString('en-US');

export default function AdminDashboard() {
  const { data, failed } = useDashboard(adminDashboard);

  if (!data) return <LoadState failed={failed} />;
  return (
    <>
      <div className="hd">
        <h1 className="t">Dashboard</h1>
      </div>
      <div className="st">
        <StatTile
          hero
          label="Users"
          icon="users"
          value={count(data.users)}
          note={`+${count(data.users_this_week)} this week`}
        />
        <StatTile label="Doctors" icon="user" value={count(data.doctors)} />
        <StatTile label="Pending verifications" icon="inbox" tone="sa" value={count(data.pending_verifications)} />
      </div>
      <div className="g2">
        <ScansChart months={data.scans_per_month} />
        <PendingList doctors={data.pending} />
      </div>
    </>
  );
}
