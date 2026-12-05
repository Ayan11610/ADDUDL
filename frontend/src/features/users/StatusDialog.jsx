// Update status (adm-UpdateStatus ADM-12; UC-04 Update Account Status): Active or Blocked only.
// "Deactivated" and the reason field are not in the ERD and are left out. Update stays off until
// a different status is chosen.
import { useState } from 'react';

const STATUSES = [
  ['ACTIVE', 'Active'],
  ['BLOCKED', 'Blocked'],
];

export default function StatusDialog({ current, busy, onCancel, onUpdate }) {
  const [status, setStatus] = useState(current);

  return (
    <div className="ov">
      <div className="dl" role="dialog" aria-modal="true" aria-labelledby="status-title">
        <p className="et status-title" id="status-title">Update status</p>
        <div className="fd" role="radiogroup" aria-labelledby="status-label">
          <label id="status-label">Status</label>
          {STATUSES.map(([value, label]) => (
            <button
              type="button"
              role="radio"
              aria-checked={status === value}
              className={status === value ? 'opt sm on' : 'opt sm'}
              key={value}
              onClick={() => setStatus(value)}
            >
              <span className="rd" />
              {label}
            </button>
          ))}
        </div>
        <div className="row status-actions">
          <button type="button" className="btn" onClick={onCancel} disabled={busy}>Cancel</button>
          <button
            type="button"
            className="btn bp"
            onClick={() => onUpdate(status)}
            disabled={busy || status === current}
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
