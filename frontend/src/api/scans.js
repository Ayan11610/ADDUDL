// MRI upload (UC-07, SFR-006): the upload gate, the doctor's patients and the upload itself. The
// upload uses XMLHttpRequest because fetch cannot report upload progress (PAT-16) yet.
import { supabase } from '../auth/supabase.js';
import { ApiError, apiFetch } from './client.js';

const query = (patientId) => (patientId ? `?patient_id=${encodeURIComponent(patientId)}` : '');

export const uploadGate = (patientId) => apiFetch(`/scans/upload-gate${query(patientId)}`);

export const uploadPatients = () => apiFetch('/scans/upload-patients');

// Returns { done, cancel }: done resolves with the stored scan or rejects with an ApiError (status 0
// when the connection failed or the upload was cancelled).
export function uploadScan({ file, patientId, onProgress }) {
  const xhr = new XMLHttpRequest();
  const done = supabase.auth.getSession().then(({ data }) => new Promise((resolve, reject) => {
    const form = new FormData();
    form.append('file', file);
    if (patientId) form.append('patient_id', patientId);
    xhr.open('POST', `${import.meta.env.VITE_API_URL}/scans`);
    xhr.setRequestHeader('Authorization', `Bearer ${data.session?.access_token}`);
    xhr.upload.onprogress = (event) => event.lengthComputable && onProgress(event.loaded, event.total);
    xhr.upload.onload = () => onProgress(file.size, file.size);
    xhr.onload = () => {
      const body = JSON.parse(xhr.responseText || '{}');
      if (xhr.status < 300) resolve(body);
      else reject(new ApiError(xhr.status, body.code, body.detail, body.fields));
    };
    xhr.onerror = () => reject(new ApiError(0, 'NETWORK', 'Could not reach ADDS. Try again.'));
    xhr.onabort = () => reject(new ApiError(0, 'CANCELLED', 'Upload cancelled.'));
    xhr.send(form);
  }));
  return { done, cancel: () => xhr.abort() };
}
