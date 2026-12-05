// Confirmations before a verification decision: "Approve doctor?" (cmp-Dialogs1) and "Reject
// application" (cmp-Dialogs2, with its reason box left out: no reason is stored).
import Dialog from '../../components/ui/Dialog.jsx';

const DIALOGS = {
  approve: { title: 'Approve doctor?', action: 'Approve', className: 'btn bp' },
  reject: { title: 'Reject application', action: 'Reject', className: 'btn bd' },
};

export default function DecisionDialog({ kind, name, busy, onCancel, onConfirm }) {
  const dialog = DIALOGS[kind];

  return (
    <Dialog title={dialog.title} text={name}>
      <button type="button" className="btn" onClick={onCancel} disabled={busy}>Cancel</button>
      <button type="button" className={dialog.className} onClick={onConfirm} disabled={busy}>
        {dialog.action}
      </button>
    </Dialog>
  );
}
