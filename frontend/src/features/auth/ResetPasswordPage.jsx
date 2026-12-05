// ResetPasswordPage: where the reset email's link lands. A valid link shows auth-Reset (AUTH-19);
// an expired, used or missing link shows auth-ResetInvalid (AUTH-21). Success goes to AUTH-20.
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { clearRecoveryLink, readRecoveryLink, setNewPassword } from '../../auth/passwordReset.js';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import Field from '../../components/ui/Field.jsx';
import StatusPanel from '../../components/ui/StatusPanel.jsx';
import useForm from '../../hooks/useForm.js';
import { PASSWORD_HINT, validateNewPassword } from '../../lib/validators.js';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [link, setLink] = useState(readRecoveryLink);
  const { errors, setErrors, bind, check, values } = useForm({ new_password: '', confirm_password: '' });
  const [busy, setBusy] = useState(false);

  // The tokens stay in memory only; drop them from the address bar and history.
  useEffect(clearRecoveryLink, []);

  const submit = async (event) => {
    event.preventDefault();
    if (!check(validateNewPassword)) return;
    setBusy(true);
    const failure = await setNewPassword(link, values.new_password);
    setBusy(false);
    if (!failure) navigate('/password-updated', { replace: true });
    else if (failure === 'same') setErrors({ new_password: 'Use a different password' });
    else setLink(null);
  };

  if (!link) {
    return (
      <AuthLayout>
        <StatusPanel tone="er" icon="alert" title="Link invalid or expired" text="">
          <Link className="btn bp bk" to="/forgot-password">Request new link</Link>
        </StatusPanel>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <form className="auth-form" noValidate onSubmit={submit}>
        <h1 className="t">New password</h1>
        <Field id="new_password" label="New password" error={errors.new_password} hint={PASSWORD_HINT}>
          <input {...bind('new_password')} type="password" autoComplete="new-password" />
        </Field>
        <Field id="confirm_password" label="Confirm password" error={errors.confirm_password}>
          <input {...bind('confirm_password')} type="password" autoComplete="new-password" />
        </Field>
        <button type="submit" className="btn bp bk" disabled={busy}>Update password</button>
      </form>
    </AuthLayout>
  );
}
