// Step 1 of registration (AUTH-09a, AUTH-10a, AUTH-11, AUTH-12): the User attributes. The password
// hint shows where the boards show it: patient step 1 only, and not beside the AUTH-12 alert.
import { Link } from 'react-router-dom';
import Alert from '../../components/ui/Alert.jsx';
import Field from '../../components/ui/Field.jsx';
import { PASSWORD_HINT } from '../../lib/validators.js';

export default function AccountStep({ form, title }) {
  const { errors, bind } = form;

  return (
    <>
      <h1 className="t">{title}</h1>
      {form.emailTaken && (
        <Alert tone="er" icon="alert">
          Email already registered. <Link to="/login">Log in</Link>
        </Alert>
      )}
      <Field id="full_name" label="Full name" error={errors.full_name}>
        <input {...bind('full_name')} autoComplete="name" />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input {...bind('email')} type="email" autoComplete="email" />
      </Field>
      <Field id="password" label="Password" error={errors.password} hint={form.config.passwordHint && !form.emailTaken ? PASSWORD_HINT : null}>
        <input {...bind('password')} type="password" autoComplete="new-password" />
      </Field>
      <button type="submit" className="btn bp bk">Next</button>
    </>
  );
}
