// Guards a role's pages: signed-out users go to login and come back after it (F1); another
// role's page shows ERR-02; a doctor waiting for approval sees only DOC-02 (decided 5 Dec 2026).
// The backend enforces the same rules on every request.
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../auth/useAuth.js';
import AccessDeniedPage from '../features/errors/AccessDeniedPage.jsx';
import PendingPage from '../features/verifications/PendingPage.jsx';

export default function RequireAuth({ role, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (user.role !== role) return <AccessDeniedPage />;
  if (user.account_status === 'PENDING') return <PendingPage />;
  return children;
}
