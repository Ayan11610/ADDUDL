// Stage meter (.m): four small bars, as many filled as the stage's level, in the stage colour.
import { STAGES } from './stages.js';

export default function StageMark({ code }) {
  const { level } = STAGES.find((stage) => stage.code === code);
  return (
    <span className={`m stage-${code.toLowerCase()}`}>
      <span aria-hidden="true">
        {[1, 2, 3, 4].map((bar) => <b key={bar} className={bar <= level ? 'on' : undefined} />)}
      </span>
      {code}
    </span>
  );
}
