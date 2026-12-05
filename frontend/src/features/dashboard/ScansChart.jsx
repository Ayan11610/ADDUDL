// ADM-01 Scans per month: MRI scans uploaded in each of the last six months (Phase 1 counts uploads,
// not analyses). Bar heights are relative to the busiest month; the current month is dark green.
import { monthName } from '../../lib/format.js';

export default function ScansChart({ months }) {
  const busiest = Math.max(1, ...months.map((month) => month.scans));

  return (
    <section className="sec">
      <div className="sh">Scans per month</div>
      <div className="chart">
        {months.map((month) => (
          <div key={month.month} title={`${month.scans} scans`}>
            <i style={{ height: `${(month.scans / busiest) * 85}%` }} />
            {monthName(month.month)}
          </div>
        ))}
      </div>
    </section>
  );
}
