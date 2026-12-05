// ResetSentPage (auth-ResetSent, AUTH-18): the same neutral message for every email.
import { Link } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import StatusPanel from '../../components/ui/StatusPanel.jsx';

export default function ResetSentPage() {
  return (
    <AuthLayout>
      <StatusPanel icon="mail" title="Check your email" text="Reset link sent.">
        <Link className="btn bk" to="/login">Back to login</Link>
      </StatusPanel>
    </AuthLayout>
  );
}
