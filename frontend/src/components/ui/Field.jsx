// Form field (.fd): label, the control, then an error (.em) or a hint (.mu), as the boards draw it.
// error true marks the control without a message (AUTH-12 marks the email field only).
export default function Field({ id, label, error, hint, children }) {
  return (
    <div className="fd">
      <label htmlFor={id}>{label}</label>
      {children}
      {typeof error === 'string' && <div className="em" id={`${id}-error`}>{error}</div>}
      {!error && hint && <div className="mu fd-hint">{hint}</div>}
    </div>
  );
}

// Class names for a control: .v once it has a value, .e when its field has an error.
export function controlClass(value, error, extra = '') {
  return ['in', extra, value ? 'v' : '', error ? 'e' : ''].filter(Boolean).join(' ');
}
