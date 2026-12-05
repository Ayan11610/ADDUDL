// Account card of a user's page: status, joined (created_at) and last login (Supabase Auth).
import { formatDate, formatLastLogin } from '../../lib/format.js';
import StatusChip from './StatusChip.jsx';

export default function AccountSection({ user }) {
  return (
    <section className="sec">
      <div className="sh">Account</div>
      <div className="kv">
        <span>Status</span>
        <div><StatusChip status={user.account_status} /></div>
        <span>Joined</span>
        <div>{formatDate(user.created_at)}</div>
        <span>Last login</span>
        <div>{user.last_sign_in_at ? formatLastLogin(user.last_sign_in_at) : '—'}</div>
      </div>
    </section>
  );
}
