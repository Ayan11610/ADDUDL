// LoggedOutPage (auth-LoggedOut, AUTH-22): shown after the user confirms log out.
import { Link } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import Icon from '../../components/ui/Icon.jsx';

export default function LoggedOutPage() {
  return (
    <AuthLayout>
      <div className="auth-form">
        <div className="ei">
          <Icon name="logout" big />
        </div>
        <h1 className="t">You&apos;re logged out</h1>
        <Link className="btn bp bk auth-spaced" to="/login">Log in again</Link>
      </div>
    </AuthLayout>
  );
}
