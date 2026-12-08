// LoginPage (auth-Login, AUTH-01; UC-01, sequence 5.4.1). No role selector: the backend identifies
// the role. Alerts: AUTH-02 to AUTH-06 and AUTH-23 (the boards drop the register line with them).
import { Link } from 'react-router-dom';
import { LOGIN_NOTICES } from '../../auth/loginNotices.js';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import Alert from '../../components/ui/Alert.jsx';
import LoginFields from './LoginFields.jsx';
import useLogin from './useLogin.js';

export default function LoginPage() {
  const form = useLogin();
  const notice = LOGIN_NOTICES[form.notice];

  return (
    <AuthLayout>
      <form className="auth-form" noValidate onSubmit={form.submit}>
        <h1 className="t">Log in</h1>
        {notice && <Alert tone={notice.tone} icon={notice.icon}>{notice.text}</Alert>}
        <LoginFields
          email={form.email}
          emailError={form.emailError}
          password={form.password}
          onEmail={form.setEmail}
          onPassword={form.setPassword}
        />
        <div className="row auth-options">
          <label className="row">
            <button
              type="button"
              role="switch"
              aria-checked={form.remember}
              className={form.remember ? 'tg on' : 'tg'}
              onClick={() => form.setRemember(!form.remember)}
            />
            Remember me
          </label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <button type="submit" className="btn bp bk" disabled={form.busy}>Log in</button>
        {!notice && (
          <p className="mu auth-alt">
            No account? <Link to="/register">Register</Link>
          </p>
        )}
      </form>
    </AuthLayout>
  );
}
