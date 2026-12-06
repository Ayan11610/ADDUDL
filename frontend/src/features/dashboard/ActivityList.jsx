// PAT-01 Recent activity: screenings (with the risk level, decided 6 Dec 2026), MRI uploads and past consultations, newest
// first. "MRI analysed" and "Report issued" rows are 8th-semester; "View all" opens History (8th)
// and is left out.
import Icon from '../../components/ui/Icon.jsx';
import { formatDayMonth } from '../../lib/format.js';
import { riskOf } from '../screening/labels.js';

const ROWS = {
  SCREENING: { icon: 'list', title: 'Screening completed' },
  SCAN: { icon: 'scan', title: 'MRI uploaded' },
  CONSULTATION: { icon: 'calendar', title: 'Consultation' },
};

export default function ActivityList({ rows }) {
  return (
    <section className="sec">
      <div className="sh">Recent activity</div>
      {rows.map((row) => (
        <div className="li" key={`${row.kind}-${row.at}`}>
          <Icon name={ROWS[row.kind].icon} />
          <div>
            <b>{ROWS[row.kind].title}</b>
            <small>{formatDayMonth(row.at)}</small>
          </div>
          {row.kind === 'SCREENING' && (
            <div className="x"><span className={`s ${riskOf(row.risk_level).tone}`}><i />{riskOf(row.risk_level).label}</span></div>
          )}
          {row.kind === 'CONSULTATION' && (
            <div className="x"><span className="s ok"><i />Done</span></div>
          )}
        </div>
      ))}
    </section>
  );
}
