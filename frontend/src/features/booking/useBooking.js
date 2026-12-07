// The booking board's state (pat-Book PAT-34, pat-BookSlotTaken PAT-35): the doctor's slots in the
// booking window, the chosen day and time, the reason, and the result of bookAppointment. A slot
// taken meanwhile reloads the slots, so it shows struck out.
import { useCallback, useEffect, useState } from 'react';
import { bookAppointment, doctorProfile, doctorSlots } from '../../api/booking.js';

const REFUSED = ['SLOT_TAKEN', 'PATIENT_CLASH', 'SLOT_NOT_OFFERED'];

export default function useBooking(doctorId) {
  const [doctor, setDoctor] = useState(null);
  const [days, setDays] = useState(null);
  const [day, setDay] = useState(null);
  const [time, setTime] = useState(null);
  const [reason, setReason] = useState('');
  const [alert, setAlert] = useState(null);
  const [busy, setBusy] = useState(false);
  const [booked, setBooked] = useState(null);
  const [failed, setFailed] = useState(null);

  const loadSlots = useCallback(() => doctorSlots(doctorId).then((rows) => {
    setDays(rows);
    return rows;
  }), [doctorId]);

  useEffect(() => {
    // A reply from a superseded load is ignored, and a day the patient has already picked is kept.
    let current = true;
    Promise.all([doctorProfile(doctorId), loadSlots()])
      .then(([profile, rows]) => {
        if (!current) return;
        setDoctor(profile);
        const first = rows.find((row) => row.slots.some((slot) => slot.free));
        setDay((picked) => picked ?? first?.date ?? null);
      })
      .catch((error) => current && setFailed(error.detail ?? 'Could not reach ADDS. Try again.'));
    return () => {
      current = false;
    };
  }, [doctorId, loadSlots]);

  const chooseDay = (key) => {
    setDay(key);
    setTime(null);
  };

  const confirm = async () => {
    setBusy(true);
    setAlert(null);
    try {
      setBooked(await bookAppointment({ doctor_id: doctorId, appointment_date: day, time_slot: time, reason }));
    } catch (error) {
      setAlert(REFUSED.includes(error.code) ? error.detail : 'Could not reach ADDS. Try again.');
      if (REFUSED.includes(error.code)) {
        setTime(null);
        await loadSlots().catch(() => {});
      }
    } finally {
      setBusy(false);
    }
  };

  return { doctor, days, day, time, reason, alert, busy, booked, failed, chooseDay, setTime, setReason, confirm };
}
