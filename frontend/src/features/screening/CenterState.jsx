// The screening's centred states (pat-ScreeningIntro PAT-04, pat-ScreeningEvaluating PAT-08,
// pat-ScreeningDeferred PAT-10, err-ScreeningService ERR-07): icon box, title, a line, then an
// action or the progress bar.
import Icon from '../../components/ui/Icon.jsx';

export default function CenterState({ tone = '', icon, title, text, children }) {
  return (
    <div className="ec qz-state">
      <div className={`ei ${tone}`}>
        <Icon name={icon} big />
      </div>
      <p className="et">{title}</p>
      {text && <p className="mu qz-state-text">{text}</p>}
      {children && <div className="row empty-actions">{children}</div>}
    </div>
  );
}
