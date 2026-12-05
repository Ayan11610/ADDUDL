// The name cell of the admin tables (.who): small avatar with initials, then the name, as a link
// to the person's page when one is given.
import { Link } from 'react-router-dom';
import { avatarTone, initials } from '../../lib/format.js';

export default function NameCell({ name, to }) {
  return (
    <div className="who">
      <div className={`av s ${avatarTone(name)}`}>{initials(name)}</div>
      {to ? <Link to={to}>{name}</Link> : name}
    </div>
  );
}
