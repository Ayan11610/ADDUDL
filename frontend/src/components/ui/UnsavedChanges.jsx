// "Unsaved changes / Leave without saving?" (cmp-Dialogs2, decided 8 Dec 2026): while `when` is
// true, leaving the page inside the app asks first, and closing or reloading the tab shows the
// browser's own prompt. Saves, logouts and ended sessions pass without asking (lib/leaving.js).
import { useEffect } from 'react';
import { useBlocker } from 'react-router-dom';
import { leavingFreely } from '../../lib/leaving.js';
import Dialog from './Dialog.jsx';

export default function UnsavedChanges({ when }) {
  const blocker = useBlocker(({ currentLocation, nextLocation }) => (
    when && !leavingFreely() && currentLocation.pathname !== nextLocation.pathname
  ));

  useEffect(() => {
    if (!when) return undefined;
    const warn = (event) => {
      if (leavingFreely()) return;
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [when]);

  if (blocker.state !== 'blocked') return null;
  return (
    <Dialog title="Unsaved changes" text="Leave without saving?">
      <button type="button" className="btn" onClick={blocker.reset}>Stay</button>
      <button type="button" className="btn bd" onClick={blocker.proceed}>Leave</button>
    </Dialog>
  );
}
