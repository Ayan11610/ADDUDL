// Full-page error layout (err-403, err-404, err-500, err-503): the logo bar, then either the large
// code (centred, as ERR-01 to ERR-04 draw it) or an icon box near the top (ERR-05).
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';

export default function ErrorPage({ code, icon, title, children }) {
  return (
    <div className="err">
      <header className="tb err-top">
        <Link className="lg" to="/" aria-label="ADDS home">
          <Logo />
        </Link>
      </header>
      {code ? (
        <div className="ec err-body">
          <div className="err-code">{code}</div>
          <h1 className="et">{title}</h1>
          <div className="row err-actions">{children}</div>
        </div>
      ) : (
        <div className="err-body">
          <div className="ec">
            <div className="ei wa"><Icon name={icon} big /></div>
            <h1 className="et">{title}</h1>
            <div className="row empty-actions">{children}</div>
          </div>
        </div>
      )}
    </div>
  );
}
