// ProfileEditForm (pat-ProfileEdit PAT-52, doc-ProfileEdit DOC-33; UC-03 updateProfile). Email is
// shown read-only and the PMDC number as a locked field (the backend refuses changes to it too);
// errors follow the ERR-14 pattern with the "fields need attention" summary; a save shows the
// "Changes saved" toast (decided 5 Dec 2026). Leaving with edits asks first (decided 8 Dec 2026).
import { useState } from 'react';
import { updateMe } from '../../api/me.js';
import useAuth from '../../auth/useAuth.js';
import Alert from '../../components/ui/Alert.jsx';
import Field from '../../components/ui/Field.jsx';
import FieldsAlert from '../../components/ui/FieldsAlert.jsx';
import Icon from '../../components/ui/Icon.jsx';
import PhoneInput from '../../components/ui/PhoneInput.jsx';
import UnsavedChanges from '../../components/ui/UnsavedChanges.jsx';
import useForm from '../../hooks/useForm.js';
import useToast from '../../hooks/useToast.js';
import { GENDERS, SPECIALIZATIONS, validateProfile } from '../../lib/validators.js';
import { PROFILE_FIELDS } from './profileFields.js';

const options = (list) => [
  <option key="" value="" disabled>Select</option>,
  ...list.map((item) => <option key={item}>{item}</option>),
];

export default function ProfileEditForm({ user, onDone }) {
  const { updateUser } = useAuth();
  const showToast = useToast();
  const fields = PROFILE_FIELDS[user.role];
  const form = useForm(fields.editable(user));
  const [failure, setFailure] = useState(null);
  const [busy, setBusy] = useState(false);
  const { errors, bind } = form;

  const submit = async (event) => {
    event.preventDefault();
    if (!form.check((values) => validateProfile(user.role, values))) return;
    setBusy(true);
    setFailure(null);
    try {
      updateUser(await updateMe(fields.toRequest(form.values)));
      showToast('Changes saved');
      onDone();
    } catch (error) {
      setBusy(false);
      if (error.code === 'VALIDATION_ERROR') form.setErrors(error.fields);
      else setFailure(error.detail ?? 'Could not reach ADDS. Try again.');
    }
  };

  return (
    <form className="sec profile-form" noValidate onSubmit={submit}>
      <UnsavedChanges when={form.dirty && !busy} />
      {failure && <Alert tone="er" icon="alert">{failure}</Alert>}
      <FieldsAlert errors={errors} />
      <div className="fg">
        <Field id="full_name" label="Full name" error={errors.full_name}>
          <input {...bind('full_name')} autoComplete="name" />
        </Field>
        <Field id="email" label="Email">
          <input id="email" className="in v" value={user.email} readOnly />
        </Field>
        {user.role === 'PATIENT' && (
          <>
            <Field id="contact_no" label="Phone" error={errors.contact_no}>
              <PhoneInput {...bind('contact_no')} />
            </Field>
            <Field id="age" label="Age" error={errors.age}>
              <input {...bind('age')} type="number" inputMode="numeric" min="18" max="120" />
            </Field>
            <Field id="gender" label="Gender" error={errors.gender}>
              <select {...bind('gender')}>{options(GENDERS)}</select>
            </Field>
            <Field id="medical_history" label="Medical history" error={errors.medical_history}>
              <textarea {...bind('medical_history', 'ta')} />
            </Field>
          </>
        )}
        {user.role === 'DOCTOR' && (
          <>
            <Field id="specialization" label="Specialty" error={errors.specialization}>
              <select {...bind('specialization')}>{options(SPECIALIZATIONS)}</select>
            </Field>
            <Field id="license_no" label="PMDC" hint="Set at registration. It can't be changed.">
              <div className="locked">
                <input id="license_no" className="in" value={user.doctor.license_no} readOnly aria-readonly="true" />
                <Icon name="lock" />
              </div>
            </Field>
          </>
        )}
      </div>
      <div className="row profile-actions">
        <button type="button" className="btn" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn bp" disabled={busy}>Save changes</button>
      </div>
    </form>
  );
}
