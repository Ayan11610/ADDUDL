// Loads a scan image through the backend as an object URL (the bucket is private), with a retry
// for a failed load (F10). The URL is released when the page closes or the scan changes.
import { useCallback, useEffect, useState } from 'react';
import { scanImage } from '../../api/scans.js';

export default function useScanImage(scanId) {
  const [image, setImage] = useState({ url: null, failed: false });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let url = null;
    let live = true;
    setImage({ url: null, failed: false });
    scanImage(scanId)
      .then((blob) => {
        url = URL.createObjectURL(blob);
        if (live) setImage({ url, failed: false });
      })
      .catch(() => live && setImage({ url: null, failed: true }));
    return () => {
      live = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [scanId, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  return { ...image, retry };
}
