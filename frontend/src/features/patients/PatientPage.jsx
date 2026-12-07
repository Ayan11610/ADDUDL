// Patient profile, doctor view (doc-Patient DOC-12, doc-Scans DOC-19): header with name, ID, gender
// and age, "Upload scan" (F9, for this patient), the Screening, Scans and Visits tiles on Overview
// (decided 7 Dec 2026) and the Overview and Scans tabs. Latest result, History, Reports and "Open
// case" are 8th semester. Only the doctor's own patients open (D11); others get the backend's 403.
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router-dom';
import { patientProfile } from '../../api/patients.js';
import Alert from '../../components/ui/Alert.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { initials } from '../../lib/format.js';
import StatTile from '../dashboard/StatTile.jsx';
import { riskOf } from '../screening/labels.js';

export default function PatientPage() {
  const { patientId } = useParams();
  const { pathname } = useLocation();
  const [patient, setPatient] = useState(null);
  const [failure, setFailure] = useState(null);

  useEffect(() => {
    setPatient(null);
    setFailure(null);
    patientProfile(patientId)
      .then(setPatient)
      .catch((error) => setFailure(error.detail ?? 'Could not reach ADDS. Try again.'));
  }, [patientId]);

  if (!patient) return failure && <Alert tone="er" icon="alert">{failure}</Alert>;
  const onScans = pathname.endsWith('/scans');
  const base = `/doctor/patients/${patient.patient_id}`;
  const facts = [patient.patient_id, patient.gender, patient.age].filter((fact) => fact !== null && fact !== '');

  return (
    <>
      <div className="hd">
        <div>
          <div className="bc"><Link to="/doctor/patients">Patients</Link> /</div>
          <div className="row application-head">
            <div className="av l">{initials(patient.full_name)}</div>
            <div>
              <h1 className="t">{patient.full_name}</h1>
              <div className="sub">{facts.join(' · ')}</div>
            </div>
          </div>
        </div>
        <div className="row">
          <Link className={onScans ? 'btn bp' : 'btn'} to={`/doctor/scans/upload?patient=${patient.patient_id}`}>
            <Icon name="upload" />Upload scan
          </Link>
        </div>
      </div>
      {!onScans && (
        <div className="st">
          <StatTile hero label="Screening" icon="list" value={patient.screening_done ? riskOf(patient.latest_risk_level).label : '—'} />
          <StatTile label="Scans" icon="scan" value={patient.scans} />
          <StatTile label="Visits" icon="calendar" value={patient.visits} />
        </div>
      )}
      <nav className="tabs">
        <NavLink to={base} end className={({ isActive }) => (isActive ? 'on' : '')}>Overview</NavLink>
        <NavLink to={`${base}/scans`} className={({ isActive }) => (isActive ? 'on' : '')}>Scans</NavLink>
      </nav>
      <Outlet context={patient} />
    </>
  );
}
