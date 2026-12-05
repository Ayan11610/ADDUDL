// Counts shown on sidebar items (ADM-02: pending verifications on "Verifications"). Reloaded on
// every page change, so the count drops as soon as the admin returns from a decision.
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { listApplications } from '../../api/verifications.js';

export default function useNavBadges(role) {
  const { pathname } = useLocation();
  const [badges, setBadges] = useState({});

  useEffect(() => {
    if (role !== 'ADMIN') return undefined;
    let current = true;
    listApplications('PENDING')
      .then((rows) => current && setBadges({ pendingDoctors: rows.length }))
      .catch(() => {});
    return () => {
      current = false;
    };
  }, [role, pathname]);

  return badges;
}
