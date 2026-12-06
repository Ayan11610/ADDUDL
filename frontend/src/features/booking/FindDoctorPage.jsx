// Find a doctor (pat-FindDoctor PAT-32; UC-06): verified, active doctors, searched by name and
// filtered by specialization. The City filter is not in the ERD and is left out. "Back to
// appointments" returns to the patient's list (decided 6 Dec 2026, like the screening detail's back
// button).
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listDoctors, specializations } from '../../api/booking.js';
import Alert from '../../components/ui/Alert.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import FilterMenu from '../../components/ui/FilterMenu.jsx';
import Icon from '../../components/ui/Icon.jsx';
import DoctorCard from './DoctorCard.jsx';

const SEARCH_DELAY = 300;

export default function FindDoctorPage() {
  const [search, setSearch] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [options, setOptions] = useState([]);
  const [doctors, setDoctors] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    specializations().then(setOptions).catch(() => setOptions([]));
  }, []);

  useEffect(() => {
    let live = true;
    const timer = setTimeout(() => {
      listDoctors({ search, specialization })
        .then((rows) => live && (setDoctors(rows), setFailed(false)))
        .catch(() => live && setFailed(true));
    }, SEARCH_DELAY);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [search, specialization]);

  const filtered = Boolean(search.trim() || specialization);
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
      <div className="row doc-filters">
        <label className="sr">
          <Icon name="search" />
          <input type="search" placeholder="Search doctors" aria-label="Search doctors" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <FilterMenu
          label="Specialty"
          options={[{ value: '', label: 'All' }, ...options.map((name) => ({ value: name, label: name }))]}
          value={specialization}
          onChange={setSpecialization}
        />
      </div>
      {failed && <Alert tone="er" icon="alert">Could not reach ADDS. Try again.</Alert>}
      {doctors?.length === 0 && (
        <EmptyState icon="users" title={filtered ? 'No doctors match your search' : 'No doctors available yet'}>
          {filtered && (
            <button type="button" className="btn" onClick={() => { setSearch(''); setSpecialization(''); }}>Clear filters</button>
          )}
        </EmptyState>
      )}
      {doctors?.length > 0 && (
        <div className="g3">
          {doctors.map((doctor) => <DoctorCard key={doctor.doctor_id} doctor={doctor} />)}
        </div>
      )}
    </>
  );
}
