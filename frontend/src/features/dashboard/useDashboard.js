// Loads a dashboard: { data, error, reload }. Tells AuthProvider when it is done, so the loader that
// follows login ends only once the figures are there (decided 6 Dec 2026).
import useAuth from '../../auth/useAuth.js';
import usePageData from '../../hooks/usePageData.js';

export default function useDashboard(load) {
  const { dashboardLoaded } = useAuth();
  return usePageData(() => load().finally(dashboardLoaded), []);
}
