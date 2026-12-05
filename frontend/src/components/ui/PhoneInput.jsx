// Phone control (contact_no, AUTH-09b and PAT-52): refuses a keystroke or paste that would go past
// 11 digits or add letters, so the field never holds more (decided 5 Dec 2026).
import { fitsPhone } from '../../lib/validators.js';

export default function PhoneInput({ onChange, ...props }) {
  return (
    <input
      {...props}
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      placeholder="+92 300 0000000"
      onChange={(event) => fitsPhone(event.target.value) && onChange(event)}
    />
  );
}
