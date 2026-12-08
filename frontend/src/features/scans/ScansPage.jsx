// MRI scans (pat-Scans PAT-13, pat-ScansEmpty PAT-14; doctor: all their patients' scans, decided
// 6 Dec 2026, in the same table with a Patient column). Columns: scan ID, date, size, status.
// "Type" (not in the ERD), the "Analysed" status and "Analyse" (8th) are left out.
import { Link } from 'react-router-dom';
import { listScans } from '../../api/scans.js';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Icon from '../../components/ui/Icon.jsx';
import PageState from '../../components/ui/PageState.jsx';
import usePageData from '../../hooks/usePageData.js';
import ScansTable from './ScansTable.jsx';

export default function ScansPage({ area }) {
  const doctor = area === 'doctor';
  const { data: rows, error, reload } = usePageData(() => listScans(), []);

  if (error || !rows) return <PageState error={error} onRetry={reload} />;
  const upload = (
    <Link className="btn bp" to={`/${area}/scans/upload`}>
      <Icon name="upload" />{doctor ? 'Upload scan' : 'Upload MRI'}
    </Link>
  );

  return (
    <>
      <div className="hd">
        <h1 className="t">MRI scans</h1>
        {rows.length > 0 && <div className="row">{upload}</div>}
      </div>
      {rows.length === 0 && <EmptyState icon="scan" title="No scans yet">{upload}</EmptyState>}
      {rows.length > 0 && <ScansTable rows={rows} area={area} showPatient={doctor} />}
    </>
  );
}
