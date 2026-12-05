// Inline alert (.al) with its icon, as the login state boards draw it.
import Icon from './Icon.jsx';

export default function Alert({ tone, icon, children }) {
  return (
    <div className={`al ${tone}`} role="alert">
      <Icon name={icon} />
      {children}
    </div>
  );
}
