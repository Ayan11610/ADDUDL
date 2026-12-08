// Offline banner (err-Offline ERR-08) at the top of the signed-in pages while the browser has no
// connection. The text says what is true for ADDS: nothing is kept offline (decided 8 Dec 2026).
import { useEffect, useState } from 'react';
import Alert from '../ui/Alert.jsx';

export default function OfflineBanner() {
  const [online, setOnline] = useState(() => navigator.onLine);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  return online ? null : <Alert tone="wa" icon="wifi">You&apos;re offline. Reconnect to save changes.</Alert>;
}
