// App root: router, auth state and the route table.
import { BrowserRouter } from 'react-router-dom';
import AuthProvider from './auth/AuthProvider.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
