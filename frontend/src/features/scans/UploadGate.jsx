// The upload gate (D10; docs/DATASET.md): no board, so the empty-state pattern (ERR-17) with the
// reason and one action. A patient is sent to the screening or to book a doctor; a doctor only sees
// why the upload is closed for that patient.
import { Link } from 'react-router-dom';
import EmptyState from '../../components/ui/EmptyState.jsx';

const PATIENT = {
  SCREENING_REQUIRED: { title: 'Take the screening first', label: 'Start screening', to: '/patient/screening' },
  SCREENING_NOT_FLAGGED: {
    title: 'Your latest screening did not recommend an MRI',
    label: 'Book a doctor',
    to: '/patient/appointments/book',
  },
};
const DOCTOR = {
  SCREENING_REQUIRED: 'This patient has not taken the screening yet',
  SCREENING_NOT_FLAGGED: "This patient's latest screening did not recommend an MRI",
};

export default function UploadGate({ reason, doctor }) {
  if (doctor) return <EmptyState icon="lock" title={DOCTOR[reason]} />;
  const { title, label, to } = PATIENT[reason];
  return (
    <EmptyState icon="lock" title={title}>
      <Link className="btn bp" to={to}>{label}</Link>
    </EmptyState>
  );
}
