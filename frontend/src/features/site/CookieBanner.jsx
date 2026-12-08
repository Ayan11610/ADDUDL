// Cookie consent (pub-Cookies PUB-13). ADDS keeps only the sign-in session and this choice, so
// Accept just hides the banner and remembers that in this browser; Settings opens the Privacy
// policy, which says what is kept (decided 8 Dec 2026). Nothing is sent to the server.
import { useState } from 'react';
import { Link } from 'react-router-dom';

const KEY = 'adds-cookies';

function accepted() {
  try {
    return localStorage.getItem(KEY) === 'accepted';
  } catch {
    return false;
  }
}

export default function CookieBanner() {
  const [shown, setShown] = useState(() => !accepted());

  if (!shown) return null;

  const accept = () => {
    try {
      localStorage.setItem(KEY, 'accepted');
    } catch {
      // Storage blocked: the banner still closes for this visit.
    }
    setShown(false);
  };

  return (
    <div className="pn cookie" role="region" aria-label="Cookies">
      <b>Cookies</b>
      <span className="mu">Essential cookies only.</span>
      <div className="row cookie-actions">
        <Link className="btn" to="/privacy">Settings</Link>
        <button type="button" className="btn bp" onClick={accept}>Accept</button>
      </div>
    </div>
  );
}
