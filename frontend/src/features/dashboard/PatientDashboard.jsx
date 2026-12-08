// PatientDashboard (pat-Dashboard PAT-01, pat-DashboardNew PAT-02; SRDS 2.4): the patient's landing
// page. Phase 1: step bar, Screening (latest risk level, decided 6 Dec 2026) and Next visit tiles, Recent activity and Upcoming. The
// Latest result and Confidence tiles are 8th-semester and left out.
import { Link } from 'react-router-dom';
import { patientDashboard } from '../../api/dashboard.js';
import useAuth from '../../auth/useAuth.js';
import Icon from '../../components/ui/Icon.jsx';
import PageState from '../../components/ui/PageState.jsx';
import { formatDayMonth } from '../../lib/format.js';
import { riskOf } from '../screening/labels.js';
import ActivityList from './ActivityList.jsx';
import NewPatientDashboard from './NewPatientDashboard.jsx';
import StatTile from './StatTile.jsx';
import StepBar from './StepBar.jsx';
import UpcomingList from './UpcomingList.jsx';
import useDashboard from './useDashboard.js';

export default function PatientDashboard() {
  const { user } = useAuth();
  const { data, error, reload } = useDashboard(patientDashboard);

  if (error || !data) return <PageState error={error} onRetry={reload} skeleton="dashboard" tiles={2} />;
  if (data.is_new) return <NewPatientDashboard fullName={user.full_name} />;
  return (
    <>
      <div className="hd">
        <h1 className="t">Dashboard</h1>
        <div className="row">
          <Link className="btn" to="/patient/scans/upload"><Icon name="upload" />Upload MRI</Link>
          <Link className="btn bp" to="/patient/appointments/book"><Icon name="calendar" />Book appointment</Link>
        </div>
      </div>
      <StepBar screeningDone={data.screening_done} scanUploaded={data.scan_uploaded} />
      <div className="st">
        <StatTile
          hero
          label="Screening risk"
          icon="list"
          value={data.screening_done ? riskOf(data.latest_risk_level).label : '—'}
        />
        <StatTile
          label="Next visit"
          icon="calendar"
          tone="tn"
          value={data.next_visit ? formatDayMonth(data.next_visit) : '—'}
        />
      </div>
      <div className="g2">
        <ActivityList rows={data.activity} />
        <UpcomingList title="Upcoming" link="/patient/appointments" linkLabel="All" rows={data.upcoming} />
      </div>
    </>
  );
}
