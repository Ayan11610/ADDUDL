// What a verification tab shows when it has no table: loading (nothing), a failed load (alert) or
// the empty state (ADM-04 "All caught up" pattern).
import Alert from '../../components/ui/Alert.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';

export default function ListState({ applications, failed, emptyText }) {
  if (failed) return <Alert tone="er" icon="alert">Could not reach ADDS. Try again.</Alert>;
  if (!applications) return null;
  return <EmptyState icon="shield" title={emptyText} />;
}
