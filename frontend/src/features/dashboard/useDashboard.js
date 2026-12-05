// Loads a dashboard once: { data, failed }.
import { useEffect, useState } from 'react';

export default function useDashboard(load) {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    load()
      .then((result) => current && setData(result))
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [load]);

  return { data, failed };
}
