// Step bar (.stw/.stp): done steps show a tick, the current step is highlighted.
export default function StepBar({ steps, current }) {
  return (
    <div className="stw">
      {steps.map((label, index) => {
        const state = index < current ? 'dn' : index === current ? 'on' : '';
        return (
          <div key={label} className={`stp ${state}`} aria-current={index === current ? 'step' : undefined}>
            <em>{index < current ? '✓' : index + 1}</em>
            {label}
            <i />
          </div>
        );
      })}
    </div>
  );
}
