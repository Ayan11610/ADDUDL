// MRI scans (pat-Scans PAT-13, pat-ScansEmpty PAT-14; doctor: all their patients' scans, decided
// 6 Dec 2026, in the same table with a Patient column). Columns: scan ID, date, size, status.
// "Type" (not in the ERD), the "Analysed" status and "Analyse" (8th) are left out.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listScans } from '../../api/scans.js';
import Alert from '../../components/ui/Alert.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Icon from '../../components/ui/Icon.jsx';
import ScansTable from './ScansTable.jsx';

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
      {rows?.length > 0 && <ScansTable rows={rows} area={area} showPatient={doctor} />}
    </>
  );
}
