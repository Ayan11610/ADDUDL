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
        { to: '/doctor/appointments', label: 'Appointments', icon: 'calendar' },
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
