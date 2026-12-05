// EmailVerifiedPage: where the verification link lands (UC-02). Supabase reports the result in
// the URL fragment: verified → auth-EmailVerified (AUTH-16a); expired or used → auth-LinkExpired
// (AUTH-16b). The tokens Supabase adds are dropped: the user logs in themselves (sequence 5.4.1).
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { resendVerification } from '../../auth/verification.js';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import StatusPanel from '../../components/ui/StatusPanel.jsx';

function readFragment() {
  const fragment = new URLSearchParams(window.location.hash.slice(1));
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
  return fragment;
}

export default function EmailVerifiedPage() {
  const navigate = useNavigate();
  const email = useSearchParams()[0].get('email');
  const [failed] = useState(() => readFragment().has('error'));
  const [busy, setBusy] = useState(false);

  const sendNewLink = async () => {
    setBusy(true);
    await resendVerification(email);
    navigate('/verify-email', { replace: true, state: { email } });
  };

  return (
    <AuthLayout>
      {failed ? (
        <StatusPanel tone="er" icon="alert" title="Link expired" text="">
          <button type="button" className="btn bp bk" disabled={busy || !email} onClick={sendNewLink}>
            Send new link
          </button>
        </StatusPanel>
      ) : (
        <StatusPanel tone="ok" icon="check" title="Email verified" text="">
          <Link className="btn bp bk" to="/login">Log in</Link>
        </StatusPanel>
      )}
    </AuthLayout>
  );
}
