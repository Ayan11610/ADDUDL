// Form state and submit for the login pages: signs in; the loader then opens the role's dashboard
// (UC-01 step 5). An email that is not in name@domain form is refused before Supabase is asked
// (decided 8 Dec 2026).
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import useAuth from '../../auth/useAuth.js';
import { validateEmail } from '../../lib/validators.js';

export default function useLogin({ adminOnly = false } = {}) {
  const { signIn } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [notice, setNotice] = useState(location.state?.notice ?? null);
  const [busy, setBusy] = useState(false);
  const [emailError, setEmailError] = useState(null);

  const submit = async (event) => {
    event.preventDefault();
    const invalid = validateEmail({ email }).email ?? null;
    setEmailError(invalid);
    if (invalid) return;
    setBusy(true);
    const result = await signIn({ email, password, remember, adminOnly });
    setBusy(false);
    if (result.notice) setNotice(result.notice);
  };

  return { email, setEmail, emailError, password, setPassword, remember, setRemember, notice, busy, submit };
}
