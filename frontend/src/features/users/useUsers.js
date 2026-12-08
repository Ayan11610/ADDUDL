// Loads one page of the admin's user list for the current role, status filter and search text.
// The search waits until typing pauses, so each key press does not call the backend.
import { viewUsers } from '../../api/users.js';
import usePageData from '../../hooks/usePageData.js';

const TYPING_PAUSE_MS = 300;

export default function useUsers({ role, status, search, page }) {
  return usePageData(
    () => viewUsers({ role, status, search: search.trim(), page }),
    [role, status, search, page],
    { delay: TYPING_PAUSE_MS, keep: true },
  );
}
