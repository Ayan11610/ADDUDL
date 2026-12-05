// Loads one page of the admin's user list for the current role, status filter and search text.
// The search waits until typing pauses, so each key press does not call the backend.
import { useEffect, useState } from 'react';
import { viewUsers } from '../../api/users.js';

const TYPING_PAUSE_MS = 300;

export default function useUsers({ role, status, search, page, reload }) {
  const [result, setResult] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    const timer = setTimeout(() => {
      viewUsers({ role, status, search: search.trim(), page })
        .then((data) => {
          if (!current) return;
          setResult(data);
          setFailed(false);
        })
        .catch(() => current && setFailed(true));
    }, TYPING_PAUSE_MS);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [role, status, search, page, reload]);

  return { result, failed };
}
