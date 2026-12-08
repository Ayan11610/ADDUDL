// One upload (UC-07, sequence 5.4.7): progress with Cancel (PAT-16), validation (PAT-17), then the
// stored scan (PAT-20) or the rejection (PAT-18, PAT-19). The browser refuses a file that is too big
// or not a JPG/PNG before sending it; the backend checks everything again (D2). A lost connection or
// a server error shows the "Upload failed" toast (ntf-Toasts NTF-23) and the drop zone again.
import { useRef, useState } from 'react';
import { uploadScan } from '../../api/scans.js';
import useToast from '../../hooks/useToast.js';

export const MAX_BYTES = 50 * 1024 * 1024;
const EXTENSIONS = ['png', 'jpg', 'jpeg'];

function precheck(file) {
  if (file.size > MAX_BYTES) {
    return { step: 'size', message: `File is ${Math.round(file.size / (1024 * 1024))} MB. Max is 50 MB.` };
  }
  if (!EXTENSIONS.includes(file.name.split('.').pop().toLowerCase())) {
    return { step: 'format', message: 'Only JPG or PNG files can be uploaded. Choose another file.' };
  }
  return null;
}

export default function useUpload(patientId) {
  const [state, setState] = useState({ phase: 'idle' });
  const current = useRef(null);
  const showToast = useToast();

  const start = async (file) => {
    const problem = precheck(file);
    if (problem) {
      setState({ phase: 'rejected', file, ...problem });
      return;
    }
    setState({ phase: 'uploading', file, loaded: 0 });
    const upload = uploadScan({
      file,
      patientId,
      onProgress: (loaded, total) => setState((old) => (
        old.phase === 'uploading' ? { ...old, loaded, phase: loaded >= total ? 'validating' : 'uploading' } : old
      )),
    });
    current.current = upload;
    try {
      const scan = await upload.done;
      setState({ phase: 'done', file, scan });
    } catch (error) {
      const lost = error.code !== 'CANCELLED' && (error.status === 0 || error.status >= 500);
      if (lost) showToast('Upload failed', 'alert');
      if (lost || error.code === 'CANCELLED') setState({ phase: 'idle' });
      else setState({ phase: 'rejected', file, step: error.fields?.step, message: error.detail, code: error.code });
    } finally {
      current.current = null;
    }
  };

  return {
    state,
    start,
    cancel: () => current.current?.cancel(),
    reset: () => setState({ phase: 'idle' }),
  };
}
