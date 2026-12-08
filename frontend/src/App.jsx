// App root: a data router (so forms can ask before leaving, decided 8 Dec 2026) around the
// server-error screens, auth state and the route table.
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import AuthProvider from './auth/AuthProvider.jsx';
import ServerErrorGate from './features/errors/ServerErrorGate.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

const router = createBrowserRouter([
  {
    path: '*',
    element: (
      <ServerErrorGate>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ServerErrorGate>
    ),
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
