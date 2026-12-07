// "Linked" card of the appointment detail (PAT-37, DOC-07): the patient's latest scan and screening,
// read from their own tables. The AI result row is 8th semester; the screening shows the risk level,
// not the score (decided 6 Dec 2026). A doctor sees them once the patient is theirs (D11).
import { Link } from 'react-router-dom';
import Icon from '../../components/ui/Icon.jsx';
import { formatDayMonth } from '../../lib/format.js';
import { riskOf } from '../screening/labels.js';

function Item({ to, icon, title, text }) {
  const body = (
    <>
      <Icon name={icon} />
      <div><b>{title}</b><small>{text}</small></div>
    </>
  );
  return to ? <Link className="li" to={to}>{body}</Link> : <div className="li">{body}</div>;
}

export default function LinkedCard({ area, linked }) {
  const empty = linked && !linked.scan && !linked.screening;
  return (
    <section className="sec">
      <div className="sh">Linked</div>
      {!linked && <p className="mu">Shown once you accept an appointment with this patient.</p>}
      {empty && <p className="mu">No scans or screening yet.</p>}
      {linked?.scan && (
        <Item
          to={`/${area}/scans/${linked.scan.scan_id}`}
          icon="scan"
          title={`Scan ${linked.scan.scan_id}`}
          text={formatDayMonth(linked.scan.uploaded_at)}
        />
      )}
      {linked?.screening && (
        <Item
          to={area === 'patient' ? `/patient/screening/${linked.screening.screening_id}` : null}
          icon="list"
          title="Screening"
          text={riskOf(linked.screening.risk_level).label}
        />
      )}
    </section>
  );
}
