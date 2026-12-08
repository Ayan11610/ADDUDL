// RegisterPage (auth-RegisterPatient/Doctor and their step 2, AUTH-09a to AUTH-12; UC-02,
// sequence 5.4.2). The patient step 2 has Back; the doctor step 2 board has only Submit. Leaving
// with anything typed asks first (cmp-Dialogs2, decided 8 Dec 2026).
import { Navigate, useParams } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import StepBar from '../../components/ui/StepBar.jsx';
import UnsavedChanges from '../../components/ui/UnsavedChanges.jsx';
import AccountStep from './AccountStep.jsx';
import DoctorDetailsStep from './DoctorDetailsStep.jsx';
import PatientDetailsStep from './PatientDetailsStep.jsx';
import useRegister, { ROLE_FORMS } from './useRegister.js';

const STEPS = ['Account', 'Details'];

function RegisterForm({ role }) {
  const form = useRegister(role);
  const Details = role === 'patient' ? PatientDetailsStep : DoctorDetailsStep;

  return (
    <AuthLayout>
      <form className="auth-form" noValidate onSubmit={form.submit}>
        <UnsavedChanges when={form.dirty} />
        <StepBar steps={STEPS} current={form.step} />
        {form.step === 0 && <AccountStep form={form} title={form.config.title} />}
        {form.step === 1 && <Details form={form} />}
        {form.step === 1 && role === 'patient' && (
          <div className="row auth-actions">
            <button type="button" className="btn" onClick={() => form.setStep(0)}>Back</button>
            <button type="submit" className="btn bp bk" disabled={form.busy}>Create account</button>
          </div>
        )}
        {form.step === 1 && role === 'doctor' && (
          <button type="submit" className="btn bp bk" disabled={form.busy}>Submit</button>
        )}
      </form>
    </AuthLayout>
  );
}

export default function RegisterPage() {
  const { role } = useParams();
  if (!ROLE_FORMS[role]) return <Navigate to="/register" replace />;
  // key: switching between /register/patient and /register/doctor starts a fresh form.
  return <RegisterForm key={role} role={role} />;
}
