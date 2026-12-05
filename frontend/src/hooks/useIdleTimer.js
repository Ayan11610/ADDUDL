// Idle session timer (decision: sign out after 30 idle minutes, warn 2 minutes before; ERR-19).
// Activity resets the timer until the warning shows; then only "Stay logged in" does.
import { useCallback, useEffect, useRef, useState } from 'react';

const ACTIVITY = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];
const TIMEOUT_MS = Number(import.meta.env.VITE_SESSION_TIMEOUT_MINUTES || 30) * 60000;
const WARNING_MS = Number(import.meta.env.VITE_SESSION_WARNING_MINUTES || 2) * 60000;

export default function useIdleTimer(onTimeout) {
  const lastActivity = useRef(Date.now());
  const [secondsLeft, setSecondsLeft] = useState(null);
  const warning = secondsLeft !== null;

  const stay = useCallback(() => {
    lastActivity.current = Date.now();
    setSecondsLeft(null);
  }, []);

  useEffect(() => {
    if (warning) return undefined;
    const touch = () => {
      lastActivity.current = Date.now();
    };
    ACTIVITY.forEach((name) => window.addEventListener(name, touch, { passive: true }));
    return () => ACTIVITY.forEach((name) => window.removeEventListener(name, touch));
  }, [warning]);

  useEffect(() => {
    const tick = setInterval(() => {
      const remaining = TIMEOUT_MS - (Date.now() - lastActivity.current);
      if (remaining <= 0) {
        clearInterval(tick);
        onTimeout();
      } else if (remaining <= WARNING_MS) {
        setSecondsLeft(Math.ceil(remaining / 1000));
      }
    }, 1000);
    return () => clearInterval(tick);
  }, [onTimeout]);

  return { warning, secondsLeft, stay };
}
