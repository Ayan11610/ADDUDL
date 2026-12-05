// Form state and submit for the login pages: signs in; the loader then opens the role's dashboard
// (UC-01 step 5).
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import useAuth from '../../auth/useAuth.js';

export default function useLogin({ adminOnly = false } = {}) {
  const { signIn } = useAuth();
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
    if (result.notice) setNotice(result.notice);
  };

  return { email, setEmail, password, setPassword, remember, setRemember, notice, busy, submit };
}
