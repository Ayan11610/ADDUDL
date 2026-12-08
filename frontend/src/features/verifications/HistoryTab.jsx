// Approved and Rejected tabs (adm-VerifyHistory ADM-07): doctor, decision and the admin who made
// it (verified_by). The board's "Date" column is left out: the ERD stores no decision date.
import NameCell from '../../components/ui/NameCell.jsx';
import ListState from './ListState.jsx';
import useApplications from './useApplications.js';

const DECISIONS = {
  APPROVED: { tone: 'ok', label: 'Approved', empty: 'No approved doctors' },
  REJECTED: { tone: 'er', label: 'Rejected', empty: 'No rejected applications' },
};

export default function HistoryTab({ status }) {
  const { data: applications, error, reload } = useApplications(status);
  const decision = DECISIONS[status];

  if (error || !applications?.length) {
    return <ListState applications={applications} error={error} onRetry={reload} emptyText={decision.empty} />;
  }
  return (
    <section className="sec tscroll">
      <table>
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Decision</th>
            <th>By</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((doctor) => (
            <tr key={doctor.doctor_id}>
              <td><NameCell name={doctor.full_name} /></td>
              <td>
                <span className={`s ${decision.tone}`}>
                  <i />
                  {decision.label}
                </span>
              </td>
              <td>{doctor.decided_by ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
