// Loads one tab of the verification list (PENDING, APPROVED or REJECTED) from the backend.
import { useEffect, useState } from 'react';
import { listApplications } from '../../api/verifications.js';

export default function useApplications(status) {
  const [applications, setApplications] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    listApplications(status)
      .then((rows) => current && setApplications(rows))
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [status]);

  return { applications, failed };
}
