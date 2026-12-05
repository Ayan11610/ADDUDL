// Runs updateAccountStatus for the list and the user page: Block (after "Block user?") or the
// Update status dialog. On success a toast; on failure ADM-13 "Couldn't update status. Try again."
// and the previous status stays (UC-04 exception).
import { useState } from 'react';
import { updateAccountStatus } from '../../api/users.js';
import useToast from '../../hooks/useToast.js';

const FAILED = "Couldn't update status. Try again.";

export default function useStatusChange(onDone) {
  const showToast = useToast();
  const [dialog, setDialog] = useState(null);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState(null);

  const open = (user, kind) => setDialog({ user, kind });
  const close = () => setDialog(null);

  const update = async (status) => {
    setBusy(true);
    setFailure(null);
    try {
      await updateAccountStatus(dialog.user.user_id, status);
      showToast('Changes saved');
    } catch (error) {
      setFailure(error.code === 'STATUS_UNCHANGED' ? error.detail : FAILED);
    }
    setBusy(false);
    setDialog(null);
    onDone();
  };

  return { dialog, busy, failure, open, close, update };
}
