// Route table. The public site (F14) takes over "/" later; until then it opens the login page.
// Inside each role's area, pages of features not built yet render an empty frame.
import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from '../components/layout/AppShell.jsx';
import AdminLoginPage from '../features/auth/AdminLoginPage.jsx';
import LoggedOutPage from '../features/auth/LoggedOutPage.jsx';
import LoginPage from '../features/auth/LoginPage.jsx';
import AdminDashboard from '../features/dashboard/AdminDashboard.jsx';
import DoctorDashboard from '../features/dashboard/DoctorDashboard.jsx';
import PatientDashboard from '../features/dashboard/PatientDashboard.jsx';
import RequireAuth from './RequireAuth.jsx';

const AREAS = [
  { path: '/patient', role: 'PATIENT', home: <PatientDashboard /> },
  { path: '/doctor', role: 'DOCTOR', home: <DoctorDashboard /> },
  { path: '/admin', role: 'ADMIN', home: <AdminDashboard /> },
];

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/logged-out" element={<LoggedOutPage />} />
      {AREAS.map(({ path, role, home }) => (
        <Route
          key={path}
          path={path}
          element={(
            <RequireAuth role={role}>
              <AppShell />
            </RequireAuth>
          )}
        >
          <Route index element={home} />
          <Route path="*" element={null} />
        </Route>
      ))}
    </Routes>
  );
}
