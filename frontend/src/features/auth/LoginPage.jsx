// LoginPage (auth-Login, AUTH-01; UC-01). No role selector: the system identifies the role.
// F0 builds the screen; F1 connects sign-in through Supabase Auth and role routing (fig 5.4.1).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout.jsx';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  return (
    <AuthLayout>
      <form className="auth-form" noValidate onSubmit={(event) => event.preventDefault()}>
        <h1 className="t">Log in</h1>
        <div className="fd">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className={email ? 'in v' : 'in'}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="fd">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            className={password ? 'in v' : 'in'}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        <div className="row auth-options">
          <label className="row">
            <button
              type="button"
              role="switch"
              aria-checked={remember}
              className={remember ? 'tg on' : 'tg'}
              onClick={() => setRemember(!remember)}
            />
            Remember me
          </label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <button type="submit" className="btn bp bk">Log in</button>
        <p className="mu auth-alt">
          No account? <Link to="/register">Register</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
