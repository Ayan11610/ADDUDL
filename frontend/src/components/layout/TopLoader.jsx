// Page transition loader (load-TopBar ERR-16h): a thin line across the top of the window while
// requests to the backend are in flight. CSS waits a moment before showing it, so quick answers
// do not flash it.
import { useEffect, useState } from 'react';
import { REQUESTS_EVENT } from '../../lib/serverEvents.js';

export default function TopLoader() {
  const [pending, setPending] = useState(0);

  useEffect(() => {
    const update = (event) => setPending(event.detail);
    window.addEventListener(REQUESTS_EVENT, update);
    return () => window.removeEventListener(REQUESTS_EVENT, update);
  }, []);

  return pending > 0 ? <div className="tl" aria-hidden="true"><i /></div> : null;
}
