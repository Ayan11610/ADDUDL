// PAT-02 (pat-DashboardNew): a patient with no screening, scan or appointment yet. Welcome by first
// name, the step bar on Screening, and the three ways to start. The links open the screening (F8),
// upload (F9) and booking (F11) pages (decided 5 Dec 2026).
import { Link } from 'react-router-dom';
import Icon from '../../components/ui/Icon.jsx';
import StepBar from './StepBar.jsx';

const ACTIONS = [
  { icon: 'list', title: 'Take screening', label: 'Start', to: '/patient/screening', primary: true },
  { icon: 'upload', title: 'Upload MRI', label: 'Upload', to: '/patient/scans/upload' },
  { icon: 'calendar', title: 'Book a doctor', label: 'Find doctor', to: '/patient/appointments/book' },
];

export default function NewPatientDashboard({ fullName }) {
  return (
    <>
      <div className="hd">
        <h1 className="t">Welcome, {fullName.split(/\s+/)[0]}</h1>
      </div>
      <StepBar screeningDone={false} scanUploaded={false} />
      <div className="g3">
        {ACTIONS.map((action) => (
          <section className="sec action-card" key={action.title}>
            <div className="ei">
              <Icon name={action.icon} big />
            </div>
            <b>{action.title}</b>
            <div className="row">
              <Link className={action.primary ? 'btn bp' : 'btn'} to={action.to}>{action.label}</Link>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
