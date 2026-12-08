// Pending tab (adm-Verifications ADM-03, empty: adm-VerificationsEmpty ADM-04): doctors waiting for
// a decision, oldest first. "Submitted" is the registration date (created_at).
import { Link } from 'react-router-dom';
import { formatDate } from '../../lib/format.js';
import NameCell from '../../components/ui/NameCell.jsx';
import ListState from './ListState.jsx';
import useApplications from './useApplications.js';

export default function PendingTab() {
  const { data: applications, error, reload } = useApplications('PENDING');

  if (error || !applications?.length) {
    return <ListState applications={applications} error={error} onRetry={reload} emptyText="All caught up" />;
  }
  return (
    <section className="sec tscroll">
      <table>
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Specialty</th>
            <th>PMDC</th>
            <th>Submitted</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {applications.map((doctor) => (
            <tr key={doctor.doctor_id}>
              <td><NameCell name={doctor.full_name} /></td>
              <td>{doctor.specialization}</td>
              <td>{doctor.license_no}</td>
              <td>{formatDate(doctor.created_at)}</td>
              <td><Link className="btn bp" to={doctor.doctor_id}>Review</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
