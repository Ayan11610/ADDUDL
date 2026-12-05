// PasswordUpdatedPage (auth-ResetDone, AUTH-20): after a reset by email the user logs in with the
// new password.
import { Link } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import StatusPanel from '../../components/ui/StatusPanel.jsx';

export default function PasswordUpdatedPage() {
  return (
    <AuthLayout>
      <StatusPanel tone="ok" icon="check" title="Password updated" text="">
        <Link className="btn bp bk" to="/login">Log in</Link>
      </StatusPanel>
    </AuthLayout>
  );
}
