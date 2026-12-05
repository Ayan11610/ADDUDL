// Auth layout (auth-Login board and the other auth boards): white form panel with logo, Help and
// footer links on the left; forest panel with the reverse mark and the headline on the right.
import { Link } from 'react-router-dom';
import Logo from '../ui/Logo.jsx';

export default function AuthLayout({ children }) {
  return (
    <div className="auth">
      <div className="auth-main">
        <header className="auth-top">
          <Link className="lg" to="/" aria-label="ADDS home">
            <Logo />
          </Link>
          <Link className="btn bt" to="/contact">Help</Link>
        </header>
        <main className="auth-body">{children}</main>
        <footer className="auth-foot">
          <span>© 2026 ADDS</span>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </footer>
      </div>
      <aside className="auth-side">
        <Logo tone="reverse" size={36} wordmark={false} />
        <div>
          <p className="auth-headline">Early Alzheimer's screening, made clear.</p>
          <div className="row auth-stats">
            <div><b>4</b><span>Stages</span></div>
            <div><b>100%</b><span>Reviewed</span></div>
          </div>
        </div>
      </aside>
    </div>
  );
}
