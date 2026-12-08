// Form state for the two registration steps (UC-02, sequence 5.4.2). Step 1 is checked before
// moving on; the backend checks everything again and answers "email exists" (AUTH-12).
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerDoctor, registerPatient } from '../../api/register.js';
import { controlClass } from '../../components/ui/Field.jsx';
import { leaveFreely } from '../../lib/leaving.js';
import { validateAccount, validateDoctorDetails, validatePatientDetails } from '../../lib/validators.js';

const ACCOUNT = { full_name: '', email: '', password: '' };
const ACCOUNT_FIELDS = Object.keys(ACCOUNT);

export const ROLE_FORMS = {
  patient: {
    title: 'Patient account',
    passwordHint: true,
    details: { age: '', gender: '', contact_no: '', medical_history: '' },
    validate: validatePatientDetails,
    send: (values) => registerPatient({ ...values, age: Number(values.age) }),
  },
  doctor: {
    title: 'Doctor account',
    passwordHint: false,
    details: { license_no: '', specialization: '' },
    validate: validateDoctorDetails,
    send: (values) => registerDoctor({ ...values, license_no: values.license_no.trim().toUpperCase() }),
  },
};

export default function useRegister(role) {
  const config = ROLE_FORMS[role];
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ ...ACCOUNT, ...config.details });
  const [errors, setErrors] = useState({});
  const [emailTaken, setEmailTaken] = useState(false);
  const [failure, setFailure] = useState(null);
  const [busy, setBusy] = useState(false);

  const change = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: null }));
    if (name === 'email') setEmailTaken(false);
  };

  const bind = (name, extra) => ({
    id: name,
    className: controlClass(values[name], errors[name], extra),
    value: values[name],
    'aria-invalid': Boolean(errors[name]),
    onChange: (event) => change(name, event.target.value),
  });

  const showErrors = (found) => {
    setErrors(found);
    if (ACCOUNT_FIELDS.some((name) => found[name])) setStep(0);
  };

  const submitAccount = () => {
    const found = validateAccount(values);
    setErrors(found);
    if (!Object.keys(found).length) setStep(1);
  };

  const submitDetails = async () => {
    const found = config.validate(values);
    if (Object.keys(found).length) return setErrors(found);
    setBusy(true);
    setFailure(null);
    try {
      await config.send(values);
      leaveFreely();
      navigate('/register/done', { replace: true, state: { role, email: values.email.trim() } });
    } catch (error) {
      setBusy(false);
      if (error.code === 'EMAIL_TAKEN') {
        setEmailTaken(true);
        showErrors({ email: true });
      } else if (error.code === 'VALIDATION_ERROR') {
        showErrors(error.fields);
      } else {
        setFailure(error.detail ?? 'Could not reach ADDS. Try again.');
      }
    }
  };

  const submit = (event) => {
    event.preventDefault();
    if (step === 0) submitAccount();
    else submitDetails();
  };

  const dirty = Object.values(values).some((value) => value !== '');

  return { config, step, setStep, values, errors, emailTaken, failure, busy, dirty, bind, submit };
}
