// Empty list (adm-UsersNoResults ADM-09): "No users match" and, when a search or filter is set,
// "Clear filters".
import EmptyState from '../../components/ui/EmptyState.jsx';

export default function NoUsers({ filtered, onClear }) {
  return (
    <EmptyState icon="search" title="No users match">
      {filtered && <button type="button" className="btn" onClick={onClear}>Clear filters</button>}
    </EmptyState>
  );
}
