// The patient's step bar (pat-Dashboard, pat-DashboardNew; activity diagram 5.6). Phase 1 tracks
// Screening and MRI upload (done or current); AI analysis, Doctor review and Report are 8th-semester
// steps and stay not started.
const STEPS = ['Screening', 'MRI upload', 'AI analysis', 'Doctor review', 'Report'];

export default function StepBar({ screeningDone, scanUploaded }) {
  const done = [screeningDone, screeningDone && scanUploaded];
  const current = done.findIndex((isDone) => !isDone);

  return (
    <section className="sec">
      <div className="stw">
        {STEPS.map((label, index) => {
          const state = done[index] ? 'dn' : index === current ? 'on' : '';
          return (
            <div className={`stp ${state}`} key={label}>
              <em>{done[index] ? '✓' : index + 1}</em>
              {label}
              <i />
            </div>
          );
        })}
      </div>
    </section>
  );
}
