// Screening history (pat-ScreeningHistory PAT-11): the patient's screenings, newest first, each
// opening its read-only detail. A screening still waiting for evaluation shows as Pending.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { screeningHistory } from '../../api/screening.js';
import Alert from '../../components/ui/Alert.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import { formatDate } from '../../lib/format.js';
import { riskOf } from './labels.js';

export default function ScreeningHistoryPage() {
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    screeningHistory().then(setRows).catch(() => setFailed(true));
  }, []);

  return (
    <>
      <div className="hd">
        <h1 className="t">Screening history</h1>
        <div className="row">
          <Link className="btn bp" to="/patient/screening">New screening</Link>
        </div>
      </div>
      {failed && <Alert tone="er" icon="alert">Could not reach ADDS. Try again.</Alert>}
      {rows?.length === 0 && <EmptyState icon="list" title="No screenings yet" />}
      {rows?.length > 0 && (
        <section className="sec tscroll">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Risk</th>
                <th>MRI advised</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const risk = riskOf(row.risk_level);
                return (
                  <tr key={row.screening_id}>
                    <td>{formatDate(row.screened_at)}</td>
                    <td><span className={`s ${risk.tone}`}><i />{risk.label}</span></td>
                    <td>{row.mri_recommended === null ? '—' : row.mri_recommended ? 'Yes' : 'No'}</td>
                    <td><Link className="btn" to={`/patient/screening/${row.screening_id}`}>View</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}
    </>
  );
}
