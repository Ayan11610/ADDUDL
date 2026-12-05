// Appointment status chip: Confirmed (green) or Requested for PENDING (sand), as on the boards.
const CHIPS = { CONFIRMED: ['ok', 'Confirmed'], PENDING: ['n', 'Requested'] };

export default function AppointmentChip({ status }) {
  const [tone, label] = CHIPS[status];
  return (
    <span className={`s ${tone}`}>
      <i />
      {label}
    </span>
  );
}
