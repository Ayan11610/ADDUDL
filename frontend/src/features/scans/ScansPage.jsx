// MRI scans (pat-Scans PAT-13, pat-ScansEmpty PAT-14; doctor: all their patients' scans, decided
// 6 Dec 2026, in the same table with a Patient column). Columns: scan ID, date, size, status.
// "Type" (not in the ERD), the "Analysed" status and "Analyse" (8th) are left out.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listScans } from '../../api/scans.js';
import Alert from '../../components/ui/Alert.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { formatDate } from '../../lib/format.js';
import { fileSize, statusOf } from './scanLabels.js';

export default function ScansPage({ area }) {
  const doctor = area === 'doctor';
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    listScans().then(setRows).catch(() => setFailed(true));
  }, []);

  const upload = (
    <Link className="btn bp" to={`/${area}/scans/upload`}>
      <Icon name="upload" />{doctor ? 'Upload scan' : 'Upload MRI'}
    </Link>
  );

  return (
    <>
      <div className="hd">
        <h1 className="t">MRI scans</h1>
        {rows?.length > 0 && <div className="row">{upload}</div>}
      </div>
      {failed && <Alert tone="er" icon="alert">Could not reach ADDS. Try again.</Alert>}
      {rows?.length === 0 && <EmptyState icon="scan" title="No scans yet">{upload}</EmptyState>}
      {rows?.length > 0 && (
        <section className="sec tscroll">
          <table>
            <thead>
              <tr>
                <th>Scan</th>
                {doctor && <th>Patient</th>}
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
                    {doctor && <td>{scan.patient_name} · {scan.patient_id}</td>}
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
      )}
    </>
  );
}
