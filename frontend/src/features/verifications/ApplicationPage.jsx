// ApplicationPage (adm-Application, ADM-05; UC-04 View User Details and Verify Doctor, sequence
// 5.4.4 verifyDoctor(doctorId)): the application with its ERD fields, then Reject or Approve after
// a confirmation. Hospital, phone and Documents are not in the ERD and are left out.
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { approveDoctor, getApplication, rejectDoctor } from '../../api/verifications.js';
import Alert from '../../components/ui/Alert.jsx';
import PageState from '../../components/ui/PageState.jsx';
import usePageData from '../../hooks/usePageData.js';
import useToast from '../../hooks/useToast.js';
import { formatDate, initials } from '../../lib/format.js';
import DecisionDialog from './DecisionDialog.jsx';

const DECIDE = { approve: approveDoctor, reject: rejectDoctor };

export default function ApplicationPage() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const { data: doctor, error, reload } = usePageData(() => getApplication(doctorId), [doctorId]);
  const [failure, setFailure] = useState(null);
  const [confirming, setConfirming] = useState(null);
  const [busy, setBusy] = useState(false);

  const decide = async () => {
    setBusy(true);
    try {
      await DECIDE[confirming](doctorId);
      showToast('Changes saved');
      navigate('/admin/verifications', { replace: true });
    } catch (error) {
      setFailure(error.detail ?? 'Could not reach ADDS. Try again.');
      setConfirming(null);
      setBusy(false);
      // Another admin may have decided first (409): reload, so the buttons go away.
      reload();
    }
  };

  if (error || !doctor) {
    const back = { to: '/admin/verifications', label: 'Back to verifications' };
    return <PageState error={error} onRetry={reload} skeleton="detail" back={back} />;
  }
  return (
    <>
      <div className="hd">
        <div>
          <div className="bc"><Link to="/admin/verifications">Verifications</Link> /</div>
          <div className="row application-head">
            <div className="av l">{initials(doctor.full_name)}</div>
            <div>
              <h1 className="t">{doctor.full_name}</h1>
              <div className="sub">Submitted {formatDate(doctor.created_at)}</div>
            </div>
          </div>
        </div>
        {doctor.account_status === 'PENDING' && (
          <div className="row">
            <button type="button" className="btn bd" onClick={() => setConfirming('reject')}>Reject</button>
            <button type="button" className="btn bp" onClick={() => setConfirming('approve')}>Approve</button>
          </div>
        )}
      </div>
      {failure && <Alert tone="er" icon="alert">{failure}</Alert>}
      <div className="g2">
        <section className="sec">
          <div className="sh">Application</div>
          <div className="kv">
            <span>Full name</span>
            <div>{doctor.full_name}</div>
            <span>Email</span>
            <div>{doctor.email}</div>
            <span>Specialty</span>
            <div>{doctor.specialization}</div>
            <span>PMDC</span>
            <div>{doctor.license_no}</div>
          </div>
        </section>
      </div>
      {confirming && (
        <DecisionDialog
          kind={confirming}
          name={doctor.full_name}
          busy={busy}
          onCancel={() => setConfirming(null)}
          onConfirm={decide}
        />
      )}
    </>
  );
}
