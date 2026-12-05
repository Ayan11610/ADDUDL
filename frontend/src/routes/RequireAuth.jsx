// Guards a role's pages: signed-out users go to login, which then opens their dashboard (UC-01
// step 5; the page they tried to open is not remembered, decided 5 Dec 2026); another
// role's page shows ERR-02; a doctor waiting for approval sees only DOC-02 (decided 5 Dec 2026).
// The backend enforces the same rules on every request.
import { Navigate } from 'react-router-dom';
import useAuth from '../auth/useAuth.js';
import AccessDeniedPage from '../features/errors/AccessDeniedPage.jsx';
import PendingPage from '../features/verifications/PendingPage.jsx';

export default function RequireAuth({ role, children }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <AccessDeniedPage />;
  if (user.account_status === 'PENDING') return <PendingPage />;
  return children;
}
