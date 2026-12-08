// AdminLoginPage (auth-AdminLogin, AUTH-07): the admin console login. Only ADMIN accounts get in;
// any other account sees the neutral AUTH-02 error.
import { LOGIN_NOTICES } from '../../auth/loginNotices.js';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import Alert from '../../components/ui/Alert.jsx';
import LoginFields from './LoginFields.jsx';
import useLogin from './useLogin.js';

export default function AdminLoginPage() {
  const form = useLogin({ adminOnly: true });
  const notice = LOGIN_NOTICES[form.notice];

  return (
    <AuthLayout>
      <form className="auth-form" noValidate onSubmit={form.submit}>
        <div className="row">
          <span className="s n"><i />Admin</span>
        </div>
        <h1 className="t">Admin log in</h1>
        {notice && <Alert tone={notice.tone} icon={notice.icon}>{notice.text}</Alert>}
        <LoginFields
          email={form.email}
          emailError={form.emailError}
          password={form.password}
          onEmail={form.setEmail}
          onPassword={form.setPassword}
        />
        <button type="submit" className="btn bp bk" disabled={form.busy}>Log in</button>
      </form>
    </AuthLayout>
  );
}
