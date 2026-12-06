// A centred page state: icon box, title, a line, then actions or a progress bar. Used by the
// screening (pat-ScreeningIntro PAT-04, pat-ScreeningEvaluating PAT-08, pat-ScreeningDeferred PAT-10,
// err-ScreeningService ERR-07) and the upload (pat-UploadSuccess PAT-20).
import Icon from './Icon.jsx';

export default function CenterState({ tone = '', icon, title, text, children }) {
  return (
    <div className="ec">
      <div className={`ei ${tone}`}>
        <Icon name={icon} big />
      </div>
      <p className="et">{title}</p>
      {text && <div className="mu">{text}</div>}
      {children && <div className="row empty-actions">{children}</div>}
    </div>
  );
}
