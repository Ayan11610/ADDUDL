// Empty state (ADM-04, ADM-09 pattern): icon box, one line and optional actions, inside a quiet card
// so it reads as part of the page rather than floating on the background (decided 5 Dec 2026).
import Icon from './Icon.jsx';

export default function EmptyState({ icon, title, children }) {
  return (
    <section className="empty">
      <div className="ec">
        <div className="ei">
          <Icon name={icon} big />
        </div>
        <p className="et">{title}</p>
        {children && <div className="row empty-actions">{children}</div>}
      </div>
    </section>
  );
}
