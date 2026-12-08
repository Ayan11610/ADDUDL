// Scan viewer (pat-ScanViewer PAT-21, doc-ScanViewer DOC-21): the image in the scan window, the
// details panel (ID, uploaded, format, size) and Download, for the owner and their doctors (D11).
// The image opens full screen (cmp-Lightbox CMP-15) with zoom. "Run analysis", the heatmap toggle
// and the slice control (3D only, D2) are left out; the doctor's subtitle names the patient.
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { scanDetail } from '../../api/scans.js';
import Alert from '../../components/ui/Alert.jsx';
import Icon from '../../components/ui/Icon.jsx';
import PageState from '../../components/ui/PageState.jsx';
import usePageData from '../../hooks/usePageData.js';
import { formatDate } from '../../lib/format.js';
import ScanLightbox from './ScanLightbox.jsx';
import { FORMAT_LABELS, fileSize } from './scanLabels.js';
import useScanImage from './useScanImage.js';

const MESSAGES = { SCAN_FORBIDDEN: 'You do not have access to this scan.' };

export default function ScanViewerPage({ area }) {
  const { scanId } = useParams();
  const { data: scan, error, reload } = usePageData(() => scanDetail(scanId), [scanId]);
  const [open, setOpen] = useState(false);
  const image = useScanImage(scanId);

  if (error || !scan) {
    const back = { to: `/${area}/scans`, label: 'Back to scans' };
    return <PageState error={error} onRetry={reload} skeleton="detail" back={back} messages={MESSAGES} />;
  }
  const name = `${scan.scan_id}.${FORMAT_LABELS[scan.file_format].toLowerCase()}`;

  return (
    <>
      <div className="hd">
        <div>
          <div className="bc"><Link to={`/${area}/scans`}>MRI scans</Link> /</div>
          <h1 className="t">Scan {scanId}</h1>
          <div className="sub">
            {formatDate(scan.uploaded_at)}{area === 'doctor' && ` · ${scan.patient_name} · ${scan.patient_id}`}
          </div>
        </div>
        {image.url && (
          <div className="row">
            <a className="btn" href={image.url} download={name}><Icon name="download" />Download</a>
          </div>
        )}
      </div>
      <div className="g2">
        <div className="scn">
          <span className="lb">{scan.scan_id}</span>
          {image.url && (
            <button type="button" className="scn-open" aria-label="Open full screen" onClick={() => setOpen(true)}>
              <img src={image.url} alt={`MRI scan ${scan.scan_id}`} />
            </button>
          )}
          {image.failed && (
            <div className="scn-retry">
              <Alert tone="er" icon="alert">The scan image could not be loaded.</Alert>
              <button type="button" className="btn" onClick={image.retry}><Icon name="refresh" />Retry</button>
            </div>
          )}
          {!image.url && !image.failed && <><Icon name="scan" big />Loading image</>}
        </div>
        <section className="sec">
          <div className="sh">Details</div>
          <div className="kv">
            <span>Scan ID</span><div>{scan.scan_id}</div>
            <span>Uploaded</span><div>{formatDate(scan.uploaded_at)}</div>
            <span>Format</span><div>{FORMAT_LABELS[scan.file_format]}</div>
            <span>Size</span><div>{fileSize(scan.file_size)}</div>
          </div>
        </section>
      </div>
      {open && <ScanLightbox url={image.url} label={scan.scan_id} downloadName={name} onClose={() => setOpen(false)} />}
    </>
  );
}
