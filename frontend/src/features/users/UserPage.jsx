// UserPage (adm-PatientUser ADM-10, adm-DoctorUser ADM-11; UC-04 View User Details, sequence 5.4.4
// viewUserDetails(userId) → viewProfile()): the profile with its ERD fields and the account. Block
// shows while the account is active; Update status always. No clinical records here.
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { viewUserDetails } from '../../api/users.js';
import Alert from '../../components/ui/Alert.jsx';
import { initials } from '../../lib/format.js';
import AccountSection from './AccountSection.jsx';
import ChangeDialogs from './ChangeDialogs.jsx';
import ProfileSection from './ProfileSection.jsx';
import useStatusChange from './useStatusChange.js';

export default function UserPage() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [failure, setFailure] = useState(null);

  const load = useCallback(() => viewUserDetails(userId)
    .then(setUser)
    .catch((error) => setFailure(error.detail ?? 'Could not reach ADDS. Try again.')), [userId]);
  const change = useStatusChange(load);

  useEffect(() => {
    load();
  }, [load]);

  if (!user) return failure && <Alert tone="er" icon="alert">{failure}</Alert>;
  const isDoctor = user.role === 'DOCTOR';
  return (
    <>
      <div className="hd">
        <div>
          <div className="bc"><Link to={isDoctor ? '/admin/users/doctors' : '/admin/users'}>Users</Link> /</div>
          <div className="row application-head">
            <div className="av l">{initials(user.full_name)}</div>
            <div>
              <h1 className="t">{user.full_name}</h1>
              <div className="sub">{isDoctor ? 'Doctor · Verified' : `Patient · ${user.patient.patient_id}`}</div>
            </div>
          </div>
        </div>
        <div className="row">
          {user.account_status === 'ACTIVE' && (
            <button type="button" className="btn bd" onClick={() => change.open(user, 'block')}>Block</button>
          )}
          <button type="button" className="btn bp" onClick={() => change.open(user, 'status')}>Update status</button>
        </div>
      </div>
      {change.failure && <Alert tone="er" icon="alert">{change.failure}</Alert>}
      <div className="g2">
        <ProfileSection user={user} />
        <AccountSection user={user} />
      </div>
      <ChangeDialogs change={change} />
    </>
  );
}
