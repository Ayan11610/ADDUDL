// UploadPage (pat-Upload PAT-15 to pat-UploadSuccess PAT-20, doc-UploadScan DOC-20; UC-07, sequence
// 5.4.7): the upload gate, the drop zone, progress, validation and the result. A doctor first picks one
// of their patients (D11). Formats and limit from D2; "Run analysis" (8th) and the DICOM/NIfTI text
// are left out. Leaving while a file is being sent asks first (cmp-Dialogs2, decided 8 Dec 2026).
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { uploadGate, uploadPatients } from '../../api/scans.js';
import Alert from '../../components/ui/Alert.jsx';
import CenterState from '../../components/ui/CenterState.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Field from '../../components/ui/Field.jsx';
import PageState from '../../components/ui/PageState.jsx';
import UnsavedChanges from '../../components/ui/UnsavedChanges.jsx';
import DropZone from './DropZone.jsx';
import UploadGate from './UploadGate.jsx';
import UploadStatus from './UploadStatus.jsx';
import { fileSize } from './scanLabels.js';
import useUpload from './useUpload.js';

export default function UploadPage({ area }) {
  const doctor = area === 'doctor';
  const asked = useSearchParams()[0].get('patient');
  const [patients, setPatients] = useState(doctor ? null : []);
  const [patientId, setPatientId] = useState('');
  const [gate, setGate] = useState(null);
  const [failure, setFailure] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const upload = useUpload(patientId);
  const { state } = upload;

  useEffect(() => {
    if (!doctor) return;
    uploadPatients()
      .then((list) => {
        setPatients(list);
        // "Upload scan" on a patient's profile (DOC-12) opens with that patient chosen.
        const chosen = list.find((patient) => patient.patient_id === asked) ?? list[0];
        if (chosen) setPatientId(chosen.patient_id);
      })
      .catch(setFailure);
  }, [doctor, asked, attempt]);

  useEffect(() => {
    if (doctor && !patientId) return;
    setGate(null);
    uploadGate(doctor ? patientId : undefined).then(setGate).catch(setFailure);
  }, [doctor, patientId, attempt]);

  const retry = () => {
    setFailure(null);
    setAttempt((count) => count + 1);
  };

  if (state.phase === 'done') {
    return (
      <CenterState tone="ok" icon="check" title="Scan uploaded" text={`${state.scan.scan_id} · ${fileSize(state.scan.file_size)}`}>
        <Link className="btn" to={`/${area}/scans/${state.scan.scan_id}`}>View scan</Link>
      </CenterState>
    );
  }

  const busy = state.phase === 'uploading' || state.phase === 'validating';
  let body = null;
  if (failure) body = <PageState error={failure} onRetry={retry} />;
  else if (doctor && patients?.length === 0) body = <EmptyState icon="users" title="No patients to upload for yet" />;
  else if (gate && !gate.allowed) body = <UploadGate reason={gate.reason} doctor={doctor} />;
  else if (gate && busy) body = <UploadStatus state={state} onCancel={upload.cancel} />;
  else if (gate) {
    const rejected = state.phase === 'rejected' ? state : null;
    body = (
      <>
        {rejected && <Alert tone="er" icon="alert">{rejected.message}</Alert>}
        <DropZone onFile={upload.start} rejected={rejected} />
      </>
    );
  }

  return (
    <>
      <UnsavedChanges when={busy} />
      <div className="hd">
        <div>
          <div className="bc"><Link to={`/${area}/scans`}>MRI scans</Link> /</div>
          <h1 className="t">Upload MRI</h1>
          <div className="sub">JPG or PNG · max 50 MB</div>
        </div>
      </div>
      {doctor && patients?.length > 0 && (
        <section className="sec">
          <Field id="upload-patient" label="Patient">
            <select
              id="upload-patient"
              className="in v"
              value={patientId}
              disabled={busy}
              onChange={(event) => { setPatientId(event.target.value); upload.reset(); }}
            >
              {patients.map((patient) => (
                <option key={patient.patient_id} value={patient.patient_id}>
                  {patient.full_name} · {patient.patient_id}
                </option>
              ))}
            </select>
          </Field>
        </section>
      )}
      {body}
    </>
  );
}
