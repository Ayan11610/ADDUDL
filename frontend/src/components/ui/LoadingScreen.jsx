// Full-screen branded loader: the ADDS mark breathing above the wordmark and a slim progress line.
// Shown on first load and refresh, after login and after logout; never for in-app navigation. With
// a failure it shows the message and "Try again" instead, so it never spins forever.
import mark from '../../assets/logo/adds-mark.svg';

export default function LoadingScreen({ failure, onRetry }) {
  if (failure) {
    return (
      <div className="ld" role="alert">
        <div className="ld-brand"><img src={mark} width="56" height="56" alt="" />adds</div>
        <p className="mu ld-failure">{failure}</p>
        <button type="button" className="btn bp" onClick={onRetry}>Try again</button>
      </div>
    );
  }
  return (
    <div className="ld" role="status" aria-label="Loading ADDS">
      <div className="ld-brand"><img className="ld-mark" src={mark} width="56" height="56" alt="" />adds</div>
      <div className="ld-bar"><i /></div>
    </div>
  );
}
