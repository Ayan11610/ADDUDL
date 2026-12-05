// Signed-in app frame (portal layout): sidebar, main panel with top bar and content, the
// idle-session warning (ERR-19) and the toasts (ntf-Toasts).
import { Outlet } from 'react-router-dom';
import SessionTimeout from '../../auth/SessionTimeout.jsx';
import ToastProvider from '../ui/ToastProvider.jsx';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';

export default function AppShell() {
  return (
    <ToastProvider>
      <div className="app">
        <Sidebar />
        <div className="mn">
          <Topbar />
          <main className="ct">
            <Outlet />
          </main>
        </div>
        <SessionTimeout />
      </div>
    </ToastProvider>
  );
}
