// ProfileView (pat-Profile PAT-51, doc-Profile DOC-32, and the admin's account; UC-03 viewProfile):
// avatar, name and subtitle with Edit, then the profile as label and value rows. Admins only view
// (no Edit; decided 5 Dec 2026).
import { initials } from '../../lib/format.js';
import { PROFILE_FIELDS } from './profileFields.js';

export default function ProfileView({ user, onEdit }) {
  const fields = PROFILE_FIELDS[user.role];

  return (
    <section className="sec">
      <div className="row profile-head">
        <div className="row">
          <div className="av l">{initials(user.full_name)}</div>
          <div>
            <b>{user.full_name}</b>
            <div className="mu">{fields.subtitle(user)}</div>
          </div>
        </div>
        {fields.editable && <button type="button" className="btn" onClick={onEdit}>Edit</button>}
      </div>
      <div className="kv">
        {fields.rows(user).map(([label, value]) => [
          <span key={`${label}-label`}>{label}</span>,
          <div key={`${label}-value`}>{value}</div>,
        ])}
      </div>
    </section>
  );
}
