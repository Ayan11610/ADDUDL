// Counts shown on sidebar items: pending verifications on the admin's "Verifications" (ADM-02) and
// open appointment requests on the doctor's "Appointments" (DOC-04). Reloaded on every page change,
// and when a page reports a change (refreshNavBadges), so a count drops as soon as a request is
// decided.
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { listAppointments } from '../../api/appointments.js';
import { listApplications } from '../../api/verifications.js';

const CHANGED = 'adds:badges-changed';

export const refreshNavBadges = () => window.dispatchEvent(new Event(CHANGED));

const LOADERS = {
  ADMIN: () => listApplications('PENDING').then((rows) => ({ pendingDoctors: rows.length })),
  DOCTOR: () => listAppointments().then((rows) => ({
    pendingRequests: rows.filter((row) => row.status === 'PENDING' && !row.past).length,
  })),
};

export default function useNavBadges(role) {
  const { pathname } = useLocation();
  const [badges, setBadges] = useState({});
  const [changes, setChanges] = useState(0);

  useEffect(() => {
    const changed = () => setChanges((count) => count + 1);
    window.addEventListener(CHANGED, changed);
    return () => window.removeEventListener(CHANGED, changed);
  }, []);

  useEffect(() => {
    const load = LOADERS[role];
    if (!load) return undefined;
    let current = true;
    load().then((counts) => current && setBadges(counts)).catch(() => {});
    return () => {
      current = false;
    };
  }, [role, pathname, changes]);

  return badges;
}
