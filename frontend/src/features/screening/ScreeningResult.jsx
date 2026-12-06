// Screening result (pat-ScreeningResult PAT-09): risk level, MRI recommended and the number of
// questions answered (the score is kept but not shown: the risk level reads better, decided 6 Dec 2026); the rule's recommendation; why (the reasons the rules found); next steps and
// the disclaimer. "Upload MRI" only when an MRI is recommended (upload gate); an urgent result shows
// the urgent-care message and no upload.
import { Link } from 'react-router-dom';
import Alert from '../../components/ui/Alert.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { formatDate } from '../../lib/format.js';
import StatTile from '../dashboard/StatTile.jsx';
import { DISCLAIMER, riskOf } from './labels.js';

export default function ScreeningResult({ result }) {
  const { evaluation } = result;
  const urgent = result.risk_level === 'URGENT';
  const tone = urgent ? 'er' : result.mri_recommended ? 'wa' : '';

  return (
    <>
      <div className="hd">
        <div>
          <h1 className="t">Screening result</h1>
          <div className="sub">{formatDate(result.screened_at)}</div>
        </div>
      </div>
      <div className="st">
        <StatTile hero label="Risk level" icon="alert" value={riskOf(result.risk_level).label} />
        <StatTile label="MRI recommended" icon="chart" value={result.mri_recommended ? 'Yes' : 'No'} />
        <StatTile label="Questions" icon="list" value={result.question_count} />
      </div>
      <Alert tone={tone} icon={tone ? 'alert' : 'check'}>{evaluation.recommendation}</Alert>
      <section className="sec">
        <div className="sh">Why?</div>
        <ul className="qz-why">
          {evaluation.reasons.map((reason) => <li key={reason}>{reason}</li>)}
        </ul>
      </section>
      <div className="row qz-actions">
        {result.mri_recommended && !urgent && (
          <Link className="btn bp" to="/patient/scans/upload"><Icon name="upload" />Upload MRI</Link>
        )}
        <Link className={urgent ? 'btn bp' : 'btn'} to="/patient/appointments/book"><Icon name="calendar" />Book doctor</Link>
        <Link className="btn" to="/patient/screening/history"><Icon name="clock" />View history</Link>
      </div>
      <p className="mu">{DISCLAIMER}</p>
    </>
  );
}
