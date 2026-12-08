// Signed-in app frame (portal layout): sidebar, main panel with top bar and content, the
// idle-session warning (ERR-19), the toasts (ntf-Toasts), the offline banner (ERR-08) and the
// top-bar loader (ERR-16h). At phone width the sidebar gives way
// to the bottom bar and the full-screen menu (CMP-22); CSS switches between them.
import { useCallback, useState } from 'react';
import { Outlet } from 'react-router-dom';
import SessionTimeout from '../../auth/SessionTimeout.jsx';
import useAuth from '../../auth/useAuth.js';
import ToastProvider from '../ui/ToastProvider.jsx';
import MobileMenu from './MobileMenu.jsx';
import OfflineBanner from './OfflineBanner.jsx';
import Sidebar from './Sidebar.jsx';
import TabBar from './TabBar.jsx';
import TopLoader from './TopLoader.jsx';
import Topbar from './Topbar.jsx';
import useNavBadges from './useNavBadges.js';

export default function AppShell() {
  const { user } = useAuth();
  const badges = useNavBadges(user.role);
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <ToastProvider>
      <div className="app">
        <Sidebar badges={badges} />
        <div className="mn">
          <Topbar onMenu={openMenu} />
          <main className="ct">
            <OfflineBanner />
            <Outlet />
          </main>
          <TabBar badges={badges} onMore={openMenu} />
        </div>
        {menuOpen && <MobileMenu badges={badges} onClose={closeMenu} />}
        <SessionTimeout />
        <TopLoader />
      </div>
    </ToastProvider>
  );
}
