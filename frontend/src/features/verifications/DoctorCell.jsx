// The doctor cell of the verification tables: small avatar with initials, then the name.
import { avatarTone, initials } from '../../lib/format.js';

export default function DoctorCell({ name }) {
  return (
    <div className="who">
      <div className={`av s ${avatarTone(name)}`}>{initials(name)}</div>
      {name}
    </div>
  );
}
