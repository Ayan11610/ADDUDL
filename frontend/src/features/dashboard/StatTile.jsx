// One stat tile (.sc): label, icon box, big value and an optional note. The first tile of a row is
// the dark green "hero" one, as on the boards.
import Icon from '../../components/ui/Icon.jsx';

export default function StatTile({ label, icon, tone = '', value, note, hero = false }) {
  return (
    <div className={hero ? 'sc hero' : 'sc'}>
      <div className="sl">{label}</div>
      <div className={`sk2 ${tone}`}>
        <Icon name={icon} />
      </div>
      <div className="sv">{value}</div>
      {note && <div className="sd">{note}</div>}
    </div>
  );
}
