// AccessDeniedPage (err-403, ERR-02): shown when a user opens another role's page.
import { Link } from 'react-router-dom';
import { ROLE_HOME } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';
import Logo from '../../components/ui/Logo.jsx';

export default function AccessDeniedPage() {
  const { user } = useAuth();

  return (
    <div className="err">
      <header className="tb err-top">
        <Link className="lg" to="/" aria-label="ADDS home">
          <Logo />
        </Link>
      </header>
      <div className="ec err-body">
        <div className="err-code">403</div>
        <h1 className="et">Access denied</h1>
        <div className="row err-actions">
          <Link className="btn bp" to={user ? ROLE_HOME[user.role] : '/login'}>Go to dashboard</Link>
        </div>
      </div>
    </div>
  );
}
