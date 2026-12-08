// Public site frame (Main and the pub-* boards): pill navigation, the page, the footer and the
// cookie banner. The footer reuses the auth pages' footer so About and the legal pages can be
// reached (decided 8 Dec 2026). The boards are desktop only: below 1200 px the links fold into a
// menu button.
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Icon from '../../components/ui/Icon.jsx';
import Logo from '../../components/ui/Logo.jsx';
import CookieBanner from './CookieBanner.jsx';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/stages', label: 'Stages' },
  { to: '/for-doctors', label: 'For doctors' },
  { to: '/find-a-doctor', label: 'Find a doctor' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

const FOOTER = [
  { to: '/about', label: 'About' },
  { to: '/disclaimer', label: 'Disclaimer' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
];

export default function SiteLayout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="pub">
      <header className={`pnav${menuOpen ? ' open' : ''}`}>
        <Link className="lg" to="/" aria-label="ADDS home">
          <Logo />
        </Link>
        <button
          type="button"
          className="ib pnav-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'x' : 'menu'} />
        </button>
        <nav className="pnav-links" aria-label="Main">
          {LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? 'on' : '')}>{label}</NavLink>
          ))}
        </nav>
        <div className="row pnav-actions">
          <Link className="btn bt" to="/login">Log in</Link>
          <Link className="btn bp" to="/register">Get started</Link>
        </div>
      </header>
      <main className="pw">
        <Outlet />
      </main>
      <footer className="auth-foot site-foot">
        <span>© 2026 ADDS</span>
        {FOOTER.map(({ to, label }) => <Link key={to} to={to}>{label}</Link>)}
      </footer>
      <CookieBanner />
    </div>
  );
}
