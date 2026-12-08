// Stages (pub-Stages, PUB-04): the four stages with the severity scale under them.
import StageMark from './StageMark.jsx';
import { STAGES } from './stages.js';

export default function StagesPage() {
  return (
    <>
      <div className="hd"><h1 className="t">Stages</h1></div>
      <div className="stages4">
        {STAGES.map(({ code, name, note }) => (
          <section key={code} className="sec">
            <StageMark code={code} />
            <div className="stage-name">{name}</div>
            <div className="mu">{note}</div>
          </section>
        ))}
      </div>
      <div className="pn scale">
        <div className="scale-bar" aria-hidden="true">
          {STAGES.map(({ code }) => <i key={code} className={`stage-${code.toLowerCase()}`} />)}
        </div>
        <div className="row mu scale-ends"><span>Normal</span><span>Higher risk</span></div>
      </div>
    </>
  );
}
