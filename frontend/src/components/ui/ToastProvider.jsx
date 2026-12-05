// Toast (ntf-Toasts, NTF-22 "Changes saved"): dark bar with an icon box, the message and a close
// button. One toast at a time; it closes itself after a few seconds.
import { useCallback, useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { ToastContext } from './toastContext.js';

const SHOW_MS = 4000;

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((text, icon = 'check') => setToast({ text, icon, key: Date.now() }), []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), SHOW_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <div className="toast" role="status" key={toast.key}>
          <div className="ei">
            <Icon name={toast.icon} />
          </div>
          <span className="toast-text">{toast.text}</span>
          <button type="button" className="toast-close" aria-label="Close" onClick={() => setToast(null)}>
            <Icon name="x" />
          </button>
        </div>
      )}
    </ToastContext.Provider>
  );
}
