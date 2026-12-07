// Scans tab of the doctor's patient profile (doc-Scans DOC-19): the patient's scans in the PAT-13
// table (decided 6 Dec 2026). "Type" and "Analyse" are left out.
import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { listScans } from '../../api/scans.js';
import Alert from '../../components/ui/Alert.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import ScansTable from '../scans/ScansTable.jsx';

export default function PatientScansTab() {
  const patient = useOutletContext();
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    listScans(patient.patient_id).then(setRows).catch(() => setFailed(true));
  }, [patient.patient_id]);

  if (failed) return <Alert tone="er" icon="alert">Could not reach ADDS. Try again.</Alert>;
  if (!rows) return null;
  return rows.length ? <ScansTable rows={rows} area="doctor" /> : <EmptyState icon="scan" title="No scans yet" />;
}
