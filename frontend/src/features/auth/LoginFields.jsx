// Email and password fields shared by the main and admin login pages (AUTH-01, AUTH-07).
import Field, { controlClass } from '../../components/ui/Field.jsx';

export default function LoginFields({ email, emailError, password, onEmail, onPassword }) {
  return (
    <>
      <Field id="email" label="Email" error={emailError}>
        <input
          id="email"
          className={controlClass(email, emailError)}
          type="email"
          autoComplete="email"
          value={email}
          aria-invalid={Boolean(emailError)}
          onChange={(event) => onEmail(event.target.value)}
        />
      </Field>
      <div className="fd">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          className={password ? 'in v' : 'in'}
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => onPassword(event.target.value)}
        />
      </div>
    </>
  );
}
