// Sidebar items per role: the Phase 1 items of PAT-03, DOC-03 and ADM-02 (docs/SCREENS.md).
// 8th-semester and not-built items (Results, Reports, History, Feedback, Review queue,
// Questionnaire, Statistics, Audit log) are left out. Admin Settings shows the admin's account,
// view only (decided 5 Dec 2026), not system settings (ADM-20).
export const NAV_ITEMS = {
  PATIENT: [
    { section: 'Overview', items: [{ to: '/patient', label: 'Dashboard', icon: 'home' }] },
    {
      section: 'Care',
      items: [
        { to: '/patient/screening', label: 'Screening', icon: 'list' },
        { to: '/patient/scans', label: 'MRI scans', icon: 'scan' },
        { to: '/patient/appointments', label: 'Appointments', icon: 'calendar' },
      ],
    },
    { section: 'Account', items: [{ to: '/patient/settings', label: 'Settings', icon: 'settings' }] },
  ],
  DOCTOR: [
    { section: 'Overview', items: [{ to: '/doctor', label: 'Dashboard', icon: 'home' }] },
    {
      section: 'Clinical',
      items: [
        { to: '/doctor/appointments', label: 'Appointments', icon: 'calendar', badge: 'pendingRequests' },
        { to: '/doctor/patients', label: 'Patients', icon: 'users' },
        { to: '/doctor/scans', label: 'MRI scans', icon: 'scan' },
      ],
    },
    { section: 'Account', items: [{ to: '/doctor/settings', label: 'Settings', icon: 'settings' }] },
  ],
  ADMIN: [
    { section: 'Overview', items: [{ to: '/admin', label: 'Dashboard', icon: 'home' }] },
    {
      section: 'Manage',
      items: [
        { to: '/admin/verifications', label: 'Verifications', icon: 'shield', badge: 'pendingDoctors' },
        { to: '/admin/users', label: 'Users', icon: 'users' },
      ],
    },
    { section: 'Account', items: [{ to: '/admin/settings', label: 'Settings', icon: 'settings' }] },
  ],
};

// Phone bottom bar (CMP-22), followed by "More". The board's patient bar loses Reports (8th);
// doctors and admins get the same pattern with their own items (decided 6 Dec 2026).
export const TAB_ITEMS = {
  PATIENT: [
    { to: '/patient', label: 'Home', icon: 'home' },
    { to: '/patient/scans', label: 'Scans', icon: 'scan' },
    { to: '/patient/appointments', label: 'Visits', icon: 'calendar' },
  ],
  DOCTOR: [
    { to: '/doctor', label: 'Home', icon: 'home' },
    { to: '/doctor/appointments', label: 'Visits', icon: 'calendar', badge: 'pendingRequests' },
    { to: '/doctor/patients', label: 'Patients', icon: 'users' },
    { to: '/doctor/scans', label: 'Scans', icon: 'scan' },
  ],
  ADMIN: [
    { to: '/admin', label: 'Home', icon: 'home' },
    { to: '/admin/verifications', label: 'Verifications', icon: 'shield', badge: 'pendingDoctors' },
    { to: '/admin/users', label: 'Users', icon: 'users' },
  ],
};
