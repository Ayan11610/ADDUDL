// After registering (sequence 5.4.2): patients see "Account created" (auth-RegisterSuccess, AUTH-13);
// doctors see "Application submitted" (auth-DoctorSubmitted, AUTH-14), pending admin verification.
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import StatusPanel from '../../components/ui/StatusPanel.jsx';

export default function RegisterDonePage() {
  const { state } = useLocation();
  if (!state?.role) return <Navigate to="/register" replace />;

  return (
    <AuthLayout>
      {state.role === 'doctor' ? (
        <StatusPanel tone="wa" icon="clock" title="Application submitted" text="Review takes 1–2 working days.">
          <Link className="btn bk" to="/">Back to home</Link>
        </StatusPanel>
      ) : (
        <StatusPanel tone="ok" icon="check" title="Account created" text="Verify your email to continue.">
          <Link className="btn bp bk" to="/login">Go to login</Link>
        </StatusPanel>
      )}
    </AuthLayout>
  );
}
