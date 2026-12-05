// Holds the signed-in user. On load it restores the Supabase session and asks the backend who it
// is, behind the branded loader; if the backend later refuses the session (blocked, expired), the
// user is signed out. Login and logout also pass through the loader, for at least
// BRAND_LOADER_MIN_MS (decided 5 Dec 2026); after login it also stays until the dashboard's figures
// have loaded, so the user never sees an empty dashboard (decided 6 Dec 2026).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMe } from '../api/me.js';
import { SESSION_ENDED_EVENT } from '../api/client.js';
import LoadingScreen from '../components/ui/LoadingScreen.jsx';
import {
  BRAND_LOADER_MIN_MS,
  NETWORK_FAILURE,
  REQUEST_TIMEOUT_MS,
  isNetworkFailure,
  wait,
  withTimeout,
} from '../lib/loading.js';
import { AuthContext } from './authContext.js';
import { ROLE_HOME } from './roles.js';
import signIn from './signIn.js';
import { supabase } from './supabase.js';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [restoring, setRestoring] = useState(true);
  const [failure, setFailure] = useState(null);
  const [busy, setBusy] = useState(false);
  // Resolves the wait for the dashboard after login; the dashboard calls dashboardLoaded().
  const dashboardWait = useRef(null);
  const navigate = useNavigate();

  const dashboardLoaded = useCallback(() => dashboardWait.current?.(), []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut({ scope: 'local' });
    setUser(null);
  }, []);

  const restore = useCallback(async () => {
    setFailure(null);
    try {
      const { data } = await withTimeout(supabase.auth.getSession());
      if (data.session) {
        try {
          setUser(await withTimeout(getMe()));
        } catch (error) {
          if (isNetworkFailure(error)) throw error;
          await signOut();
        }
      }
      setRestoring(false);
    } catch {
      setFailure(NETWORK_FAILURE);
    }
  }, [signOut]);

  useEffect(() => {
    restore();
  }, [restore]);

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
      signOut,
      dashboardLoaded,
      // After a profile update (F4) the backend returns the new account; the sidebar follows it.
      updateUser: setUser,
      // The loader appears only once Supabase accepts the credentials, so a wrong password shows
      // its error at once. After the loader the user always lands on their dashboard (UC-01 step 5).
      signIn: async (details) => {
        let shownAt = 0;
        const result = await signIn({
          ...details,
          onAccepted: () => {
            shownAt = Date.now();
            setBusy(true);
          },
        });
        if (!result.user) {
          setBusy(false);
          return result;
        }
        // A doctor waiting for approval lands on DOC-02, which loads nothing. The 15 s cap means a
        // hanging request cannot keep the loader up; the dashboard then shows its own error.
        const loaded =
          result.user.account_status === 'PENDING'
            ? null
            : new Promise((resolve) => {
                dashboardWait.current = resolve;
              });
        navigate(ROLE_HOME[result.user.role], { replace: true });
        setUser(result.user);
        await Promise.all([
          wait(BRAND_LOADER_MIN_MS - (Date.now() - shownAt)),
          loaded && Promise.race([loaded, wait(REQUEST_TIMEOUT_MS)]),
        ]);
        dashboardWait.current = null;
        setBusy(false);
        return result;
      },
      // Confirmed logout: loader, end the session, then the page guard replaces the protected
      // page with login. Every protected route needs a user, so Back cannot show one.
      logOut: async () => {
        setBusy(true);
        await Promise.all([supabase.auth.signOut({ scope: 'local' }), wait(BRAND_LOADER_MIN_MS)]);
        setUser(null);
        setBusy(false);
      },
    }),
    [user, signOut, navigate, dashboardLoaded],
  );

  if (restoring) return <LoadingScreen failure={failure} onRetry={restore} />;
  return (
    <AuthContext.Provider value={value}>
      {children}
      {busy && <LoadingScreen />}
    </AuthContext.Provider>
  );
}
