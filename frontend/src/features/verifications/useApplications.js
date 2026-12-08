// Loads one tab of the verification list (PENDING, APPROVED or REJECTED) from the backend.
import { listApplications } from '../../api/verifications.js';
import usePageData from '../../hooks/usePageData.js';

export default function useApplications(status) {
  return usePageData(() => listApplications(status), [status]);
}
