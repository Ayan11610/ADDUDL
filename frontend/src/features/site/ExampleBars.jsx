// Example output bars (Main and pub-HowItWorks): one labelled bar per stage. Static marketing
// content from the boards; ADDS makes no predictions in Phase 1.
import { STAGES } from './stages.js';

export default function ExampleBars({ tight = false }) {
  return (
    <div className={`ex-bars${tight ? ' tight' : ''}`}>
      {STAGES.map(({ code, example }) => (
        <div key={code} className={`ex-bar stage-${code.toLowerCase()}`}>
          <div className="row ex-label">
            <span><i />{code}</span>
            <span className="mu">{example}%</span>
          </div>
          <div className="bar"><div style={{ width: `${example}%` }} /></div>
        </div>
      ))}
    </div>
  );
}
