// The users table (adm-Users): name (opens the user's page), email, status, last active and "⋯".
import Icon from '../../components/ui/Icon.jsx';
import NameCell from '../../components/ui/NameCell.jsx';
import { formatDate } from '../../lib/format.js';
import StatusChip from './StatusChip.jsx';

export default function UsersTable({ users, onMore }) {
  return (
    <section className="sec tscroll">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Last active</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.user_id}>
              <td><NameCell name={user.full_name} to={`/admin/users/${user.user_id}`} /></td>
              <td>{user.email}</td>
              <td><StatusChip status={user.account_status} /></td>
              <td>{user.last_sign_in_at ? formatDate(user.last_sign_in_at) : '—'}</td>
              <td>
                <button
                  type="button"
                  className="btn bi"
                  aria-label={`Update status of ${user.full_name}`}
                  onClick={() => onMore(user)}
                >
                  <Icon name="more" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
