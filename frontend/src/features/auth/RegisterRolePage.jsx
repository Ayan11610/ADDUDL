// RegisterRolePage (auth-RegisterRole, AUTH-08; use case 3.3: patients and doctors register).
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import Icon from '../../components/ui/Icon.jsx';

const ROLES = [
  { value: 'patient', icon: 'user', label: 'Patient', text: 'Screening and MRI analysis' },
  { value: 'doctor', icon: 'shield', label: 'Doctor', text: 'Review patient cases' },
];

export default function RegisterRolePage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('patient');

  return (
    <AuthLayout>
      <div className="auth-form" role="radiogroup" aria-labelledby="register-title">
        <h1 className="t" id="register-title">Create account</h1>
        {ROLES.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={role === option.value}
            className={role === option.value ? 'opt on' : 'opt'}
            onClick={() => setRole(option.value)}
          >
            <span className="ei"><Icon name={option.icon} /></span>
            <span>
              {option.label}
              <span className="mu">{option.text}</span>
            </span>
            <span className="rd" />
          </button>
        ))}
        <button type="button" className="btn bp bk" onClick={() => navigate(`/register/${role}`)}>
          Continue
        </button>
        <p className="mu auth-alt">
          Have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
