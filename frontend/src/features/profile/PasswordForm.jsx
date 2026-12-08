// Change password (pat-Password PAT-53, doc-Password DOC-34; UC-03, sequence 5.4.3
// changePassword(oldPwd, newPwd)). The backend checks the current password. The user stays
// logged in; the form clears and the "Changes saved" toast confirms (decided 5 Dec 2026). Field
// errors get the "fields need attention" summary; leaving with typed text asks first (8 Dec 2026).
import { useState } from 'react';
import { changePassword } from '../../api/me.js';
import useAuth from '../../auth/useAuth.js';
import Alert from '../../components/ui/Alert.jsx';
import Field from '../../components/ui/Field.jsx';
import FieldsAlert from '../../components/ui/FieldsAlert.jsx';
import UnsavedChanges from '../../components/ui/UnsavedChanges.jsx';
import useForm from '../../hooks/useForm.js';
import useToast from '../../hooks/useToast.js';
import { PASSWORD_HINT, validatePasswordChange } from '../../lib/validators.js';

export default function PasswordForm() {
  const showToast = useToast();
  const { user } = useAuth();
  const form = useForm({ current_password: '', new_password: '', confirm_password: '' });
  const [failure, setFailure] = useState(null);
  const [busy, setBusy] = useState(false);
  const { errors, bind, values } = form;

  const submit = async (event) => {
    event.preventDefault();
    if (!form.check((current) => validatePasswordChange(current, user.email))) return;
    setBusy(true);
    setFailure(null);
    try {
      await changePassword({ current_password: values.current_password, new_password: values.new_password });
      form.reset();
      showToast('Changes saved');
    } catch (error) {
      if (error.code === 'VALIDATION_ERROR') form.setErrors(error.fields);
      else setFailure(error.detail ?? 'Could not reach ADDS. Try again.');
    }
    setBusy(false);
  };

  return (
    <form className="password-form" noValidate onSubmit={submit}>
      <UnsavedChanges when={form.dirty} />
      {failure && <Alert tone="er" icon="alert">{failure}</Alert>}
      <FieldsAlert errors={errors} />
      <Field id="current_password" label="Current password" error={errors.current_password}>
        <input {...bind('current_password')} type="password" autoComplete="current-password" />
      </Field>
      <Field id="new_password" label="New password" error={errors.new_password} hint={PASSWORD_HINT}>
        <input {...bind('new_password')} type="password" autoComplete="new-password" />
      </Field>
      <Field id="confirm_password" label="Confirm password" error={errors.confirm_password}>
        <input {...bind('confirm_password')} type="password" autoComplete="new-password" />
      </Field>
      <div>
        <button type="submit" className="btn bp" disabled={busy}>Update password</button>
      </div>
    </form>
  );
}
