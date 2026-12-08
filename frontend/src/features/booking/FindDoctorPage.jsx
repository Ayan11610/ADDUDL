// Find a doctor (pat-FindDoctor PAT-32; UC-06): the doctor list under the page header. "Back to
// appointments" returns to the patient's list (decided 6 Dec 2026, like the screening detail's back
// button).
import { Link } from 'react-router-dom';
import Icon from '../../components/ui/Icon.jsx';
import DoctorDirectory from './DoctorDirectory.jsx';

export default function FindDoctorPage() {
  return (
    <>
      <div className="hd">
        <div>
          <div className="bc"><Link to="/patient/appointments">Appointments</Link> /</div>
          <h1 className="t">Find a doctor</h1>
        </div>
        <div className="row">
          <Link className="btn" to="/patient/appointments"><Icon name="arrowLeft" />Back to appointments</Link>
        </div>
      </div>
      <DoctorDirectory />
    </>
  );
}
