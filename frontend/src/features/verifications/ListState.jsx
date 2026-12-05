// What a verification tab shows when it has no table: loading (nothing), a failed load (alert) or
// the empty state (ADM-04 "All caught up" pattern: icon box and one line).
import Alert from '../../components/ui/Alert.jsx';
import Icon from '../../components/ui/Icon.jsx';

export default function ListState({ applications, failed, emptyText }) {
  if (failed) return <Alert tone="er" icon="alert">Could not reach ADDS. Try again.</Alert>;
  if (!applications) return null;
  return (
    <div className="ec">
      <div className="ei">
        <Icon name="shield" big />
      </div>
      <p className="et">{emptyText}</p>
    </div>
  );
}
