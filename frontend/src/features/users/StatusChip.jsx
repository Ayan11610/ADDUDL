// Account status chip: Active (green) or Blocked (red), as in adm-Users.
const CHIPS = { ACTIVE: ['ok', 'Active'], BLOCKED: ['er', 'Blocked'] };

export default function StatusChip({ status }) {
  const [tone, label] = CHIPS[status];
  return (
    <span className={`s ${tone}`}>
      <i />
      {label}
    </span>
  );
}
