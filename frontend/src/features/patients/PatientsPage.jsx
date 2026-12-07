// My patients (doc-Patients DOC-10, doc-PatientsEmpty DOC-11): the doctor's patients (D11), searched
// by name or ID, 20 per page. Columns: patient, ID, age, last visit (decided 7 Dec 2026) and Open.
// "Last result" and the Stage filter are 8th semester.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listPatients } from '../../api/patients.js';
import Alert from '../../components/ui/Alert.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Icon from '../../components/ui/Icon.jsx';
import NameCell from '../../components/ui/NameCell.jsx';
import Pager from '../../components/ui/Pager.jsx';
import { formatDate } from '../../lib/format.js';

const SEARCH_DELAY = 300;

export default function PatientsPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [result, setResult] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    const timer = setTimeout(() => {
      listPatients({ search, page })
        .then((data) => live && (setResult(data), setFailed(false)))
        .catch(() => live && setFailed(true));
    }, SEARCH_DELAY);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [search, page]);

  const searching = Boolean(search.trim());
  const none = result && result.total === 0;
  return (
    <>
      <div className="hd">
        <h1 className="t">Patients</h1>
      </div>
      {failed && <Alert tone="er" icon="alert">Could not reach ADDS. Try again.</Alert>}
      {(!none || searching) && (
        <div className="row">
          <label className="sr">
            <Icon name="search" />
            <input
              type="search"
              placeholder="Search patients"
              aria-label="Search patients"
              value={search}
              onChange={(event) => { setSearch(event.target.value); setPage(1); }}
            />
          </label>
        </div>
      )}
      {none && (
        <EmptyState icon="users" title={searching ? 'No patients match your search' : 'No patients yet'}>
          {searching && <button type="button" className="btn" onClick={() => setSearch('')}>Clear search</button>}
        </EmptyState>
      )}
      {result?.items.length > 0 && (
        <>
          <section className="sec tscroll">
            <table>
              <thead>
                <tr><th>Patient</th><th>ID</th><th>Age</th><th>Last visit</th><th aria-label="Actions" /></tr>
              </thead>
              <tbody>
                {result.items.map((patient) => (
                  <tr key={patient.patient_id}>
                    <td><NameCell name={patient.full_name} /></td>
                    <td>{patient.patient_id}</td>
                    <td>{patient.age ?? '—'}</td>
                    <td>{patient.last_visit ? formatDate(`${patient.last_visit}T00:00:00`) : '—'}</td>
                    <td><Link className="btn" to={`/doctor/patients/${patient.patient_id}`}>Open</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <Pager page={page} pageSize={result.page_size} total={result.total} onPage={setPage} />
        </>
      )}
    </>
  );
}
