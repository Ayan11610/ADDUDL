// Result screen of the auth flows (AUTH-13 to AUTH-16b, AUTH-22): icon box, title, one line, action.
import Icon from './Icon.jsx';

export default function StatusPanel({ tone = '', icon, title, text, children }) {
  return (
    <div className="auth-form">
      <div className={`ei ${tone}`}>
        <Icon name={icon} big />
      </div>
      <h1 className="t">{title}</h1>
      {text !== undefined && <div className="mu">{text}</div>}
      {children}
    </div>
  );
}
