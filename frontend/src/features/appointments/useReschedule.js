// The reschedule board's state (pat-Reschedule PAT-38): the appointment, its doctor's slots in the
// booking window (D4), the chosen day and time, and the reschedule call (D5: the old appointment is
// cancelled and a new request made, in one step). A slot taken meanwhile reloads the slots.
import { useCallback, useEffect, useState } from 'react';
import { appointmentDetail, rescheduleAppointment } from '../../api/appointments.js';
import { doctorSlots } from '../../api/booking.js';
import { failureText } from './appointmentLabels.js';

const SLOT_REFUSED = ['SLOT_TAKEN', 'PATIENT_CLASH', 'SLOT_NOT_OFFERED'];

export default function useReschedule(appointmentId) {
  const [appointment, setAppointment] = useState(null);
  const [days, setDays] = useState(null);
  const [day, setDay] = useState(null);
  const [time, setTime] = useState(null);
  const [alert, setAlert] = useState(null);
  const [busy, setBusy] = useState(false);
  const [moved, setMoved] = useState(null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const loadSlots = useCallback((doctorId) => doctorSlots(doctorId).then((rows) => {
    setDays(rows);
    return rows;
  }), []);

  useEffect(() => {
    // A reply from a superseded load is ignored, and a day the patient has already picked is kept.
    let current = true;
    appointmentDetail(appointmentId)
      .then((detail) => {
        if (!current) return null;
        setAppointment(detail);
        return loadSlots(detail.doctor_id).then((rows) => {
          const first = rows.find((row) => row.slots.some((slot) => slot.free));
          if (current) setDay((picked) => picked ?? first?.date ?? null);
        });
      })
      .catch((failure) => current && setError(failure));
    return () => {
      current = false;
    };
  }, [appointmentId, loadSlots, attempt]);

  const retry = () => {
    setError(null);
    setAttempt((count) => count + 1);
  };

  const chooseDay = (key) => {
    setDay(key);
    setTime(null);
  };

  const confirm = async () => {
    setBusy(true);
    setAlert(null);
    try {
      setMoved(await rescheduleAppointment(appointmentId, { appointment_date: day, time_slot: time }));
    } catch (failure) {
      setAlert(failureText(failure));
      if (SLOT_REFUSED.includes(failure.code)) {
        setTime(null);
        await loadSlots(appointment.doctor_id).catch(() => {});
      }
    } finally {
      setBusy(false);
    }
  };

  return { appointment, days, day, time, alert, busy, moved, error, retry, chooseDay, setTime, confirm };
}
