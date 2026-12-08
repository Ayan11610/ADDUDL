// Scans tab of the doctor's patient profile (doc-Scans DOC-19): the patient's scans in the PAT-13
// table (decided 6 Dec 2026). "Type" and "Analyse" are left out.
import { useOutletContext } from 'react-router-dom';
import { listScans } from '../../api/scans.js';
import EmptyState from '../../components/ui/EmptyState.jsx';
import PageState from '../../components/ui/PageState.jsx';
import usePageData from '../../hooks/usePageData.js';
import ScansTable from '../scans/ScansTable.jsx';

export default function PatientScansTab() {
  const patient = useOutletContext();
  const { data: rows, error, reload } = usePageData(() => listScans(patient.patient_id), [patient.patient_id]);

  if (error || !rows) return <PageState error={error} onRetry={reload} skeleton="rows" />;
  return rows.length ? <ScansTable rows={rows} area="doctor" /> : <EmptyState icon="scan" title="No scans yet" />;
}
