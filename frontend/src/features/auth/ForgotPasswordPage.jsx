// ForgotPasswordPage (auth-Forgot, AUTH-17; UC-01, sequence 5.4.1 resetPassword(email)). Any
// valid email goes on to AUTH-18, so the page never says whether an account exists.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { resetPassword } from '../../auth/passwordReset.js';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import Field from '../../components/ui/Field.jsx';
import useForm from '../../hooks/useForm.js';
import { validateEmail } from '../../lib/validators.js';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { errors, bind, check, values } = useForm({ email: '' });
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!check(validateEmail)) return;
    setBusy(true);
    await resetPassword(values.email.trim());
    navigate('/forgot-password/sent', { replace: true });
  };

  return (
    <AuthLayout>
      <form className="auth-form" noValidate onSubmit={submit}>
        <h1 className="t">Reset password</h1>
        <Field id="email" label="Email" error={errors.email}>
          <input {...bind('email')} type="email" autoComplete="email" />
        </Field>
        <button type="submit" className="btn bp bk" disabled={busy}>Send reset link</button>
        <p className="auth-alt">
          <Link to="/login">Back to login</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
