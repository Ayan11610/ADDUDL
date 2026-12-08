// One Users tab (adm-Users ADM-08, no results: adm-UsersNoResults ADM-09, failed change:
// adm-StatusFailed ADM-13): search, Status filter, the table and 20 per page (decided 5 Dec 2026).
// "Last active" is the last sign-in in Supabase Auth. "⋯" opens Update status.
import { useState } from 'react';
import Alert from '../../components/ui/Alert.jsx';
import Icon from '../../components/ui/Icon.jsx';
import ChangeDialogs from './ChangeDialogs.jsx';
import FilterMenu from '../../components/ui/FilterMenu.jsx';
import NoUsers from './NoUsers.jsx';
import PageState from '../../components/ui/PageState.jsx';
import Pager from '../../components/ui/Pager.jsx';
import UsersTable from './UsersTable.jsx';
import useStatusChange from './useStatusChange.js';
import useUsers from './useUsers.js';

const STATUS_OPTIONS = [
  { value: null, label: 'All' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'BLOCKED', label: 'Blocked' },
];

export default function UsersTab({ role }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState(null);
  const [page, setPage] = useState(1);
  const { data: result, error, reload } = useUsers({ role, status, search, page });
  const change = useStatusChange(reload);

  const filter = (setter) => (value) => {
    setter(value);
    setPage(1);
  };
  const clearFilters = () => {
    setSearch('');
    setStatus(null);
    setPage(1);
  };

  if (error || !result) return <PageState error={error} onRetry={reload} skeleton="rows" />;
  return (
    <>
      {change.failure && <Alert tone="er" icon="alert">{change.failure}</Alert>}
      <div className="row">
        <label className="sr">
          <Icon name="search" />
          <input
            type="search"
            placeholder="Search users"
            aria-label="Search users"
            value={search}
            onChange={(event) => filter(setSearch)(event.target.value)}
          />
        </label>
        <FilterMenu label="Status" options={STATUS_OPTIONS} value={status} onChange={filter(setStatus)} />
      </div>
      {result.items.length
        ? (
          <>
            <UsersTable users={result.items} onMore={(user) => change.open(user, 'status')} />
            <Pager page={page} pageSize={result.page_size} total={result.total} onPage={setPage} />
          </>
        )
        : <NoUsers filtered={Boolean(search.trim() || status)} onClear={clearFilters} />}
      <ChangeDialogs change={change} />
    </>
  );
}
