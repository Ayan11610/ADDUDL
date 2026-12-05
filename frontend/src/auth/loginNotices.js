// Login alerts: AUTH-02 and AUTH-04 to AUTH-06 and AUTH-23, plus the unverified-email message
// (decided 5 Dec 2026; no board). Wording is copied from the boards. Pending doctors log in to
// DOC-02 instead of seeing AUTH-03 (decided 5 Dec 2026).
export const LOGIN_NOTICES = {
  invalid: { tone: 'er', icon: 'alert', text: 'Incorrect email or password' },
  rejected: { tone: 'er', icon: 'x', text: 'Application not approved' },
  blocked: { tone: 'er', icon: 'lock', text: 'Account blocked. Contact support.' },
  locked: { tone: 'wa', icon: 'lock', text: 'Too many attempts. Try in 15 min.' },
  unverified: { tone: 'er', icon: 'alert', text: 'Verify your email first. Check your inbox.' },
  expired: { tone: 'wa', icon: 'clock', text: 'Session expired. Log in again.' },
  // No board: the app's usual connection message; "Log in" is the retry.
  network: { tone: 'er', icon: 'alert', text: 'Could not reach ADDS. Check your connection and try again.' },
};
