// Loads a page's data: { data, error, reload }. When the inputs (deps) change, a detail page drops
// the old record at once, while a searched list (keep) leaves its rows on screen until the new ones
// arrive; `delay` waits for typing to pause. reload() clears a failure, so the skeleton shows again
// while it retries, and refreshes the data after an action.
import { useCallback, useEffect, useState } from 'react';

export default function usePageData(load, deps, { delay = 0, keep = false } = {}) {
  const key = JSON.stringify(deps);
  const [state, setState] = useState({ key, data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    const timer = setTimeout(() => {
      load()
        .then((data) => live && setState({ key, data, error: null }))
        .catch((error) => live && setState((old) => ({ key, data: old.data, error })));
    }, delay);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [key, attempt]);

  const reload = useCallback(() => {
    setState((old) => ({ ...old, error: null }));
    setAttempt((count) => count + 1);
  }, []);

  const current = keep || state.key === key;
  return { data: current ? state.data : null, error: current ? state.error : null, reload };
}
