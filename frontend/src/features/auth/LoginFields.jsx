// Email and password fields shared by the main and admin login pages (AUTH-01, AUTH-07).
export default function LoginFields({ email, password, onEmail, onPassword }) {
  return (
    <>
      <div className="fd">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          className={email ? 'in v' : 'in'}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => onEmail(event.target.value)}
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
          onChange={(event) => onPassword(event.target.value)}
        />
      </div>
    </>
  );
}
