// The two ways to change a status: "Block user?" (cmp-Dialogs1) and Update status (ADM-12).
import Dialog from '../../components/ui/Dialog.jsx';
import StatusDialog from './StatusDialog.jsx';

export default function ChangeDialogs({ change }) {
  const { dialog, busy, close, update } = change;
  if (!dialog) return null;
  if (dialog.kind === 'block') {
    return (
      <Dialog title="Block user?" text={dialog.user.full_name}>
        <button type="button" className="btn" onClick={close} disabled={busy}>Cancel</button>
        <button type="button" className="btn bd" onClick={() => update('BLOCKED')} disabled={busy}>Block</button>
      </Dialog>
    );
  }
  return <StatusDialog current={dialog.user.account_status} busy={busy} onCancel={close} onUpdate={update} />;
}
