// PAT-01 Recent activity and the "Recent" card of the doctor's patient profile (DOC-12, forDoctor):
// screenings (with the risk level, decided 6 Dec 2026), MRI uploads and past consultations, newest
// first. The doctor's board titles the card "Recent", names a screening "Screening" and does not
// mark a consultation "Done". "MRI analysed" and "Report
// issued" rows are 8th-semester; "View all" opens History (8th) and is left out.
import Icon from '../../components/ui/Icon.jsx';
import { formatDayMonth } from '../../lib/format.js';
import { riskOf } from '../screening/labels.js';

const ROWS = {
  SCREENING: { icon: 'list', title: 'Screening completed' },
  SCAN: { icon: 'scan', title: 'MRI uploaded' },
  CONSULTATION: { icon: 'calendar', title: 'Consultation' },
};

export default function ActivityList({ rows, forDoctor = false }) {
  return (
    <section className="sec">
      <div className="sh">{forDoctor ? 'Recent' : 'Recent activity'}</div>
      {rows.map((row) => (
        <div className="li" key={`${row.kind}-${row.at}`}>
          <Icon name={ROWS[row.kind].icon} />
          <div>
            <b>{forDoctor && row.kind === 'SCREENING' ? 'Screening' : ROWS[row.kind].title}</b>
            <small>{formatDayMonth(row.at)}</small>
          </div>
          {row.kind === 'SCREENING' && (
            <div className="x"><span className={`s ${riskOf(row.risk_level).tone}`}><i />{riskOf(row.risk_level).label}</span></div>
          )}
          {row.kind === 'CONSULTATION' && !forDoctor && (
            <div className="x"><span className="s ok"><i />Done</span></div>
          )}
        </div>
      ))}
    </section>
  );
}
