// What a page shows before its data is in: the skeleton while loading, then by the kind of failure
// "Request timed out" with Try again (err-Timeout ERR-09, also when the network is down), "Record
// not found" with a way back (err-NotFound ERR-12), ERR-04 for a server error (decided 8 Dec 2026,
// opened by ServerErrorGate) or the refusal's own message (403, 409 ...).
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { isServerError, reportServerError } from '../../lib/serverEvents.js';
import Alert from './Alert.jsx';
import CenterState from './CenterState.jsx';
import Icon from './Icon.jsx';
import Skeleton from './Skeleton.jsx';

export default function PageState({ error, onRetry, back, messages = {}, skeleton = 'table', tiles }) {
  const server = isServerError(error);

  useEffect(() => {
    if (server) reportServerError(error.status);
  }, [server, error]);

  if (!error) return <Skeleton kind={skeleton} tiles={tiles} />;
  if (server) return null;
  if (!error.status) {
    return (
      <CenterState tone="wa" icon="clock" title="Request timed out">
        <button type="button" className="btn bp" onClick={onRetry}><Icon name="refresh" />Try again</button>
      </CenterState>
    );
  }
  if (error.status === 404 && back) {
    return (
      <CenterState icon="search" title="Record not found">
        <Link className="btn" to={back.to}>{back.label}</Link>
      </CenterState>
    );
  }
  return <Alert tone="er" icon="alert">{messages[error.code] ?? error.detail ?? 'Something went wrong.'}</Alert>;
}
