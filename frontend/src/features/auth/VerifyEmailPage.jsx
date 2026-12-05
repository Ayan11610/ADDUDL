// VerifyEmailPage (auth-VerifyEmail, AUTH-15): shown after a new verification link was sent.
import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { resendVerification } from '../../auth/verification.js';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import StatusPanel from '../../components/ui/StatusPanel.jsx';

export default function VerifyEmailPage() {
  const email = useLocation().state?.email;
  const [busy, setBusy] = useState(false);
  if (!email) return <Navigate to="/login" replace />;

  const resend = async () => {
    setBusy(true);
    await resendVerification(email);
    setBusy(false);
  };

  return (
    <AuthLayout>
      <StatusPanel icon="mail" title="Check your email" text={`Link sent to ${email}`}>
        <button type="button" className="btn bk" disabled={busy} onClick={resend}>Resend link</button>
      </StatusPanel>
    </AuthLayout>
  );
}
