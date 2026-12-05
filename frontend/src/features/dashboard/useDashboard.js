// Loads a dashboard once: { data, failed }. Tells AuthProvider when it is done, so the loader that
// follows login ends only once the figures are there (decided 6 Dec 2026).
import { useEffect, useState } from 'react';
import useAuth from '../../auth/useAuth.js';

export default function useDashboard(load) {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const { dashboardLoaded } = useAuth();

  useEffect(() => {
    let current = true;
    load()
      .then((result) => current && setData(result))
      .catch(() => current && setFailed(true))
      .finally(() => current && dashboardLoaded());
    return () => {
      current = false;
    };
  }, [load, dashboardLoaded]);

  return { data, failed };
}
