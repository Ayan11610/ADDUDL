// DoctorDashboard (doc-Dashboard DOC-01; SRDS 2.4): Today's appointments and Patients tiles (D11:
// patients with a CONFIRMED appointment) and the Today list. Pending reviews, Reports this week,
// the review queue and "Review queue" are 8th-semester and left out; "Type" is not in the ERD.
import { Link } from 'react-router-dom';
import { doctorDashboard } from '../../api/dashboard.js';
import Icon from '../../components/ui/Icon.jsx';
import PageState from '../../components/ui/PageState.jsx';
import StatTile from './StatTile.jsx';
import UpcomingList from './UpcomingList.jsx';
import useDashboard from './useDashboard.js';

export default function DoctorDashboard() {
  const { data, error, reload } = useDashboard(doctorDashboard);

  if (error || !data) return <PageState error={error} onRetry={reload} skeleton="dashboard" tiles={2} />;
  return (
    <>
      <div className="hd">
        <h1 className="t">Dashboard</h1>
        <div className="row">
          <Link className="btn" to="/doctor/scans/upload"><Icon name="upload" />Upload scan</Link>
        </div>
      </div>
      <div className="st">
        <StatTile hero label="Today's appointments" icon="calendar" value={data.todays_appointments} />
        <StatTile label="Patients" icon="users" value={data.patients} />
      </div>
      <UpcomingList
        title="Today"
        link="/doctor/appointments/calendar"
        linkLabel="Calendar"
        rows={data.today}
        showTime
      />
    </>
  );
}
