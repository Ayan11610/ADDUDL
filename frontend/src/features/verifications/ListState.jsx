// What a verification tab shows when it has no table: the skeleton rows while loading, the failure
// (PageState) or the empty state (ADM-04 "All caught up" pattern).
import EmptyState from '../../components/ui/EmptyState.jsx';
import PageState from '../../components/ui/PageState.jsx';

export default function ListState({ applications, error, onRetry, emptyText }) {
  if (error || !applications) return <PageState error={error} onRetry={onRetry} skeleton="rows" />;
  return <EmptyState icon="shield" title={emptyText} />;
}
