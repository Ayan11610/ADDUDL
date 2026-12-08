// NotFoundPage (err-404, ERR-01): any address the app does not have. "Go home" opens the signed-in
// user's dashboard, otherwise the start page.
import { Link } from 'react-router-dom';
import { ROLE_HOME } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';
import ErrorPage from '../../components/ui/ErrorPage.jsx';

export default function NotFoundPage() {
  const { user } = useAuth();

  return (
    <ErrorPage code="404" title="Page not found">
      <Link className="btn bp" to={user ? ROLE_HOME[user.role] : '/'}>Go home</Link>
    </ErrorPage>
  );
}
