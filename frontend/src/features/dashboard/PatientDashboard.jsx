// PatientDashboard (pat-Dashboard PAT-01, pat-DashboardNew PAT-02; SRDS 2.4): the patient's landing
// page. Phase 1: step bar, Screening score and Next visit tiles, Recent activity and Upcoming. The
// Latest result and Confidence tiles are 8th-semester and left out.
import { Link } from 'react-router-dom';
import { patientDashboard } from '../../api/dashboard.js';
import useAuth from '../../auth/useAuth.js';
import Icon from '../../components/ui/Icon.jsx';
import { formatDayMonth } from '../../lib/format.js';
import ActivityList from './ActivityList.jsx';
import LoadState from './LoadState.jsx';
import NewPatientDashboard from './NewPatientDashboard.jsx';
import StatTile from './StatTile.jsx';
import StepBar from './StepBar.jsx';
import UpcomingList from './UpcomingList.jsx';
import useDashboard from './useDashboard.js';
import { scoreText } from './score.js';

export default function PatientDashboard() {
  const { user } = useAuth();
  const { data, failed } = useDashboard(patientDashboard);

  if (!data) return <LoadState failed={failed} />;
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
          label="Screening score"
          icon="list"
          value={data.latest_score === null ? '—' : scoreText(data.latest_score)}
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
