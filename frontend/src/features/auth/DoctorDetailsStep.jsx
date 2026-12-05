// Step 2 for doctors (auth-RegisterDoctor2, AUTH-10b). ERD fields only (D3): PMDC number →
// license_no, specialty → specialization; hospital and licence document are left out.
import Alert from '../../components/ui/Alert.jsx';
import Field from '../../components/ui/Field.jsx';
import { SPECIALIZATIONS } from '../../lib/validators.js';

export default function DoctorDetailsStep({ form }) {
  const { errors, bind } = form;

  return (
    <>
      <h1 className="t">Professional details</h1>
      {form.failure && <Alert tone="er" icon="alert">{form.failure}</Alert>}
      <Field id="license_no" label="PMDC number" error={errors.license_no}>
        <input {...bind('license_no')} placeholder="12345-N" />
      </Field>
      <Field id="specialization" label="Specialty" error={errors.specialization}>
        <select {...bind('specialization')}>
          <option value="" disabled>Select</option>
          {SPECIALIZATIONS.map((specialty) => <option key={specialty}>{specialty}</option>)}
        </select>
      </Field>
    </>
  );
}
