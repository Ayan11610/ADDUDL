// Holds the signed-in user. On load it restores the Supabase session and asks the backend who it
// is; if the backend later refuses the session (blocked, expired), the user is signed out.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMe } from '../api/me.js';
import { SESSION_ENDED_EVENT } from '../api/client.js';
import { AuthContext } from './authContext.js';
import signIn from './signIn.js';
import { supabase } from './supabase.js';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const signOut = useCallback(async () => {
    await supabase.auth.signOut({ scope: 'local' });
    setUser(null);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session) {
        try {
          setUser(await getMe());
        } catch {
          await signOut();
        }
      }
      setLoading(false);
    });
  }, [signOut]);

  useEffect(() => {
    const endSession = (event) => {
      navigate('/login', { replace: true, state: { notice: event.detail } });
      signOut();
    };
    window.addEventListener(SESSION_ENDED_EVENT, endSession);
    return () => window.removeEventListener(SESSION_ENDED_EVENT, endSession);
  }, [navigate, signOut]);

  const value = useMemo(
    () => ({
      user,
      loading,
      signOut,
      // After a profile update (F4) the backend returns the new account; the sidebar follows it.
      updateUser: setUser,
      signIn: async (details) => {
        const result = await signIn(details);
        if (result.user) setUser(result.user);
        return result;
      },
    }),
    [user, loading, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
