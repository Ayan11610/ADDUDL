// Form state and submit for the login pages: signs in, then goes back to the page the user
// first asked for, or to the role's dashboard (UC-01 step 5).
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROLE_HOME } from '../../auth/roles.js';
import useAuth from '../../auth/useAuth.js';

export default function useLogin({ adminOnly = false } = {}) {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [notice, setNotice] = useState(location.state?.notice ?? null);
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    const result = await signIn({ email, password, remember, adminOnly });
    setBusy(false);
    if (result.notice) {
      setNotice(result.notice);
      return;
    }
    navigate(location.state?.from ?? ROLE_HOME[result.user.role], { replace: true });
  };

  return { email, setEmail, password, setPassword, remember, setRemember, notice, busy, submit };
}
