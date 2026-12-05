// Step 2 for patients (auth-RegisterPatient2, AUTH-09b). ERD fields only (D3): age in the
// date-of-birth position, contact_no from phone, medical_history in place of city.
import Alert from '../../components/ui/Alert.jsx';
import Field from '../../components/ui/Field.jsx';
import PhoneInput from '../../components/ui/PhoneInput.jsx';
import { GENDERS } from '../../lib/validators.js';

export default function PatientDetailsStep({ form }) {
  const { errors, bind } = form;

  return (
    <>
      <h1 className="t">Personal details</h1>
      {form.failure && <Alert tone="er" icon="alert">{form.failure}</Alert>}
      <div className="fg">
        <Field id="age" label="Age" error={errors.age}>
          <input {...bind('age')} type="number" inputMode="numeric" min="18" max="120" />
        </Field>
        <Field id="gender" label="Gender" error={errors.gender}>
          <select {...bind('gender')}>
            <option value="" disabled>Select</option>
            {GENDERS.map((gender) => <option key={gender}>{gender}</option>)}
          </select>
        </Field>
      </div>
      <Field id="contact_no" label="Phone" error={errors.contact_no}>
        <PhoneInput {...bind('contact_no')} />
      </Field>
      <Field id="medical_history" label="Medical history (optional)" error={errors.medical_history}>
        <textarea {...bind('medical_history', 'ta')} />
      </Field>
    </>
  );
}
