// Doctor list with search and the Specialty filter, shared by the patient's Find a doctor (PAT-32)
// and the public one (PUB-06): verified, active doctors from GET /doctors. The City filter is not
// in the ERD and is left out.
import { useEffect, useState } from 'react';
import { listDoctors, specializations } from '../../api/booking.js';
import EmptyState from '../../components/ui/EmptyState.jsx';
import FilterMenu from '../../components/ui/FilterMenu.jsx';
import Icon from '../../components/ui/Icon.jsx';
import PageState from '../../components/ui/PageState.jsx';
import usePageData from '../../hooks/usePageData.js';
import DoctorCard from './DoctorCard.jsx';

const SEARCH_DELAY = 300;

export default function DoctorDirectory() {
  const [search, setSearch] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [options, setOptions] = useState([]);

  useEffect(() => {
    specializations().then(setOptions).catch(() => setOptions([]));
  }, []);

  const { data: doctors, error, reload } = usePageData(
    () => listDoctors({ search, specialization }),
    [search, specialization],
    { delay: SEARCH_DELAY, keep: true },
  );

  if (error || !doctors) return <PageState error={error} onRetry={reload} skeleton="rows" />;
  const filtered = Boolean(search.trim() || specialization);
  return (
    <>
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
      {doctors.length === 0 && (
        <EmptyState icon="users" title={filtered ? 'No doctors match your search' : 'No doctors available yet'}>
          {filtered && (
            <button type="button" className="btn" onClick={() => { setSearch(''); setSpecialization(''); }}>Clear filters</button>
          )}
        </EmptyState>
      )}
      {doctors.length > 0 && (
        <div className="g3">
          {doctors.map((doctor) => <DoctorCard key={doctor.doctor_id} doctor={doctor} />)}
        </div>
      )}
    </>
  );
}
