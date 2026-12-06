// Display text for scans: format names, file sizes and the status chip. Only "Uploaded" exists in Phase 1;
// the 8th semester adds the analysis statuses.
export const FORMAT_LABELS = { PNG: 'PNG', JPEG: 'JPG' };

// Sizes as the boards write them ("4.2 MB"); files under 1 MB in KB so they never read "0.0 MB".
const unitOf = (bytes) => (bytes < 1024 * 1024 ? { size: 1024, name: 'KB' } : { size: 1024 * 1024, name: 'MB' });

export function fileSize(bytes) {
  const unit = unitOf(bytes);
  return `${Math.max(0.1, bytes / unit.size).toFixed(1)} ${unit.name}`;
}

// Upload progress in the total's unit, as PAT-16 writes it: "2.7 of 4.2 MB".
export function progressText(loaded, total) {
  const unit = unitOf(total);
  return `${(loaded / unit.size).toFixed(1)} of ${fileSize(total)}`;
}

const STATUSES = { UPLOADED: { label: 'Uploaded', tone: 'g' } };

export const statusOf = (status) => STATUSES[status] ?? { label: status, tone: 'g' };
