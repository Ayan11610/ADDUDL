// The scans table of pat-Scans PAT-13, the doctor's scan list and a patient's Scans tab (doc-Scans
// DOC-19): scan ID, (patient), date, size, status and Open. "Type" (not in the ERD) and "Analyse"
// (8th) are left out.
import { Link } from 'react-router-dom';
import { formatDate } from '../../lib/format.js';
import { fileSize, statusOf } from './scanLabels.js';

export default function ScansTable({ rows, area, showPatient = false }) {
  return (
    <section className="sec tscroll">
      <table>
        <thead>
          <tr>
            <th>Scan</th>
            {showPatient && <th>Patient</th>}
            <th>Date</th>
            <th>Size</th>
            <th>Status</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {rows.map((scan) => {
            const status = statusOf(scan.scan_status);
            return (
              <tr key={scan.scan_id}>
                <td>{scan.scan_id}</td>
                {showPatient && <td>{scan.patient_name} · {scan.patient_id}</td>}
                <td>{formatDate(scan.uploaded_at)}</td>
                <td>{fileSize(scan.file_size)}</td>
                <td><span className={`s ${status.tone}`}><i />{status.label}</span></td>
                <td><Link className="btn" to={`/${area}/scans/${scan.scan_id}`}>Open</Link></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
