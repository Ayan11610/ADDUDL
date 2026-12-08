// Holds the signed-in user. On load it restores the Supabase session and asks the backend who it
// is, behind the branded loader; if the backend later refuses the session (blocked, expired), the
// user is signed out. Login and logout also pass through the loader, for at least
// BRAND_LOADER_MIN_MS (decided 5 Dec 2026). After login, and on a refresh of the dashboard, it also
// stays until the dashboard's figures have loaded, so no one sees an empty dashboard (decided 6 Dec 2026).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMe } from '../api/me.js';
import { SESSION_ENDED_EVENT } from '../api/client.js';
import LoadingScreen from '../components/ui/LoadingScreen.jsx';
import { leaveFreely } from '../lib/leaving.js';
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

  // Promise for the dashboard's figures, or null when the user is not about to see a dashboard (a
  // doctor waiting for approval sees DOC-02). Capped, so a hanging request cannot keep the loader up;
  // the dashboard then shows its own error.
  const dashboardReady = useCallback((account, path) => {
    if (account.account_status === 'PENDING' || path !== ROLE_HOME[account.role]) return null;
    const loaded = new Promise((resolve) => {
      dashboardWait.current = resolve;
    });
    return Promise.race([loaded, wait(REQUEST_TIMEOUT_MS)]).then(() => {
      dashboardWait.current = null;
    });
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut({ scope: 'local' });
    setUser(null);
  }, []);

  const restore = useCallback(async () => {
    setFailure(null);
    try {
      const { data } = await withTimeout(supabase.auth.getSession());
      let ready = null;
      if (data.session) {
        try {
          const account = await withTimeout(getMe());
          ready = dashboardReady(account, window.location.pathname.replace(/\/$/, ''));
          setUser(account);
          setBusy(Boolean(ready));
        } catch (error) {
          if (isNetworkFailure(error)) throw error;
          await signOut();
        }
      }
      setRestoring(false);
      // A refreshed dashboard renders under the loader until its figures are in (no minimum here).
      if (ready) {
        await ready;
        setBusy(false);
      }
    } catch {
      setFailure(NETWORK_FAILURE);
    }
  }, [signOut, dashboardReady]);

  useEffect(() => {
    restore();
  }, [restore]);

  useEffect(() => {
    const endSession = (event) => {
      leaveFreely();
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
        const home = ROLE_HOME[result.user.role];
        const ready = dashboardReady(result.user, home);
        navigate(home, { replace: true });
        setUser(result.user);
        await Promise.all([wait(BRAND_LOADER_MIN_MS - (Date.now() - shownAt)), ready]);
        setBusy(false);
        return result;
      },
      // Confirmed logout: loader, end the session, then the page guard replaces the protected
      // page with login. Every protected route needs a user, so Back cannot show one.
      logOut: async () => {
        setBusy(true);
        await Promise.all([supabase.auth.signOut({ scope: 'local' }), wait(BRAND_LOADER_MIN_MS)]);
        leaveFreely();
        setUser(null);
        setBusy(false);
      },
    }),
    [user, signOut, navigate, dashboardLoaded, dashboardReady],
  );

  if (restoring) return <LoadingScreen failure={failure} onRetry={restore} />;
  return (
    <AuthContext.Provider value={value}>
      {children}
      {busy && <LoadingScreen />}
    </AuthContext.Provider>
  );
}
