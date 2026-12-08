// Form state for the password and profile forms: values, per-field errors (ERR-14 pattern: the
// control turns red and the message shows under it), a bind() for each control and whether anything
// differs from the starting values (for the unsaved-changes dialog).
import { useState } from 'react';
import { controlClass } from '../components/ui/Field.jsx';

export default function useForm(initial) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  const bind = (name, extra) => ({
    id: name,
    className: controlClass(values[name], errors[name], extra),
    value: values[name],
    'aria-invalid': Boolean(errors[name]),
    onChange: (event) => {
      const { value } = event.target;
      setValues((current) => ({ ...current, [name]: value }));
      setErrors((current) => ({ ...current, [name]: null }));
    },
  });

  // Runs the rules; returns true when the form may be sent.
  const check = (validate) => {
    const found = validate(values);
    setErrors(found);
    return !Object.keys(found).length;
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
  };

  const dirty = Object.keys(initial).some((name) => values[name] !== initial[name]);

  return { values, errors, setErrors, bind, check, reset, dirty };
}
