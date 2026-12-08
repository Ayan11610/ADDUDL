// Summary above a form whose fields have errors (err-FormValidation ERR-14): "2 fields need
// attention". Each field still shows its own message underneath.
import Alert from './Alert.jsx';

export default function FieldsAlert({ errors }) {
  const count = Object.values(errors).filter(Boolean).length;
  if (!count) return null;
  return <Alert tone="er" icon="alert">{count === 1 ? '1 field needs attention' : `${count} fields need attention`}</Alert>;
}
