// Replaces the whole app with ERR-04 "Something went wrong" when a page's data fails with a server
// error, or ERR-05 "Under maintenance" on any 503 (decided 8 Dec 2026). Both buttons reload, which
// asks the server again.
import { useEffect, useState } from 'react';
import ErrorPage from '../../components/ui/ErrorPage.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { SERVER_ERROR_EVENT } from '../../lib/serverEvents.js';

const reload = () => window.location.reload();

export default function ServerErrorGate({ children }) {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    // A 503 outranks a 500 reported for the same failure.
    const show = (event) => setStatus((current) => Math.max(current ?? 0, event.detail));
    window.addEventListener(SERVER_ERROR_EVENT, show);
    return () => window.removeEventListener(SERVER_ERROR_EVENT, show);
  }, []);

  if (status === 503) {
    return (
      <ErrorPage icon="settings" title="Under maintenance">
        <button type="button" className="btn" onClick={reload}><Icon name="refresh" />Refresh</button>
      </ErrorPage>
    );
  }
  if (status === 500) {
    return (
      <ErrorPage code="500" title="Something went wrong">
        <button type="button" className="btn bp" onClick={reload}><Icon name="refresh" />Try again</button>
      </ErrorPage>
    );
  }
  return children;
}
