// AccessDeniedPage (err-403, ERR-02): shown when a user opens another role's page.
import { Link } from 'react-router-dom';
import { ROLE_HOME } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';
import ErrorPage from '../../components/ui/ErrorPage.jsx';

export default function AccessDeniedPage() {
  const { user } = useAuth();

  return (
    <ErrorPage code="403" title="Access denied">
      <Link className="btn bp" to={user ? ROLE_HOME[user.role] : '/login'}>Go to dashboard</Link>
    </ErrorPage>
  );
}
