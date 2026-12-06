// Mini-Cog-style clock task: set the hands to "10 past 11". Drag a hand on the face (mouse, pen or
// touch: the inner part of the face moves the hour hand, the outer part the minute hand) or use the
// buttons. The answer is the hour hand's place on the dial (0 to 12) and the minute. A drag is kept
// here until the pointer is lifted, so the page does not shift under the finger mid-drag (answering
// clears the unanswered alert above the question).
import { useRef, useState } from 'react';
import Icon from '../../components/ui/Icon.jsx';

const START = { hour: 0, minute: 0 };
const HOUR_STEP = 0.25;
const INNER_RADIUS = 60;
const NUMBERS = Array.from({ length: 12 }, (_, at) => at + 1);

const wrap = (value, size) => ((value % size) + size) % size;
const round = (value) => Math.round(value * 100) / 100;

function point(angle, radius) {
  const radians = (angle * Math.PI) / 180;
  return { x: Math.sin(radians) * radius, y: -Math.cos(radians) * radius };
}

export default function ClockTask({ answer, onAnswer }) {
  const [draft, setDraft] = useState(null);
  const time = draft ?? answer ?? START;
  const dragging = useRef(null);

  const place = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left - box.width / 2;
    const y = event.clientY - box.top - box.height / 2;
    const angle = wrap((Math.atan2(x, -y) * 180) / Math.PI, 360);
    return { angle, radius: (Math.hypot(x, y) / (box.width / 2)) * 120 };
  };

  const move = (hand, angle) => {
    if (hand === 'hour') setDraft({ ...time, hour: wrap(round(angle / 30), 12) });
    else setDraft({ ...time, minute: wrap(Math.round(angle / 6), 60) });
  };

  const onUp = () => {
    dragging.current = null;
    if (draft) onAnswer(draft);
    setDraft(null);
  };

  const onDown = (event) => {
    const { angle, radius } = place(event);
    dragging.current = radius < INNER_RADIUS ? 'hour' : 'minute';
    event.currentTarget.setPointerCapture(event.pointerId);
    move(dragging.current, angle);
  };

  const onMove = (event) => {
    if (dragging.current) move(dragging.current, place(event).angle);
  };

  const hourTip = point(time.hour * 30, 50);
  const minuteTip = point(time.minute * 6, 82);
  const step = (change) => onAnswer({ ...time, ...change });

  return (
    <div className="clk">
      <svg
        className="clk-face"
        viewBox="-120 -120 240 240"
        role="img"
        aria-label="Clock face with an hour hand and a minute hand"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <circle r="112" className="clk-rim" />
        {NUMBERS.map((number) => {
          const at = point(number * 30, 92);
          return <text key={number} x={at.x} y={at.y} className="clk-num">{number}</text>;
        })}
        <line x2={hourTip.x} y2={hourTip.y} className="clk-hand hour" />
        <line x2={minuteTip.x} y2={minuteTip.y} className="clk-hand" />
        <circle r="5" className="clk-pin" />
      </svg>
      <div className="clk-controls">
        <div className="row">
          <span className="mu">Hour hand</span>
          <button type="button" className="btn bi" aria-label="Move the hour hand back" onClick={() => step({ hour: wrap(time.hour - HOUR_STEP, 12) })}><Icon name="minus" /></button>
          <button type="button" className="btn bi" aria-label="Move the hour hand forward" onClick={() => step({ hour: wrap(time.hour + HOUR_STEP, 12) })}><Icon name="plus" /></button>
        </div>
        <div className="row">
          <span className="mu">Minute hand</span>
          <button type="button" className="btn bi" aria-label="Move the minute hand back" onClick={() => step({ minute: wrap(time.minute - 1, 60) })}><Icon name="minus" /></button>
          <button type="button" className="btn bi" aria-label="Move the minute hand forward" onClick={() => step({ minute: wrap(time.minute + 1, 60) })}><Icon name="plus" /></button>
        </div>
      </div>
    </div>
  );
}
