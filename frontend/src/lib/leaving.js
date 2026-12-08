// Lets the next navigation pass the unsaved-changes check (cmp-Dialogs2): after a form is saved,
// and when a session ends or the user logs out, the app moves on without asking.
const GRACE_MS = 1000;
let until = 0;

export const leaveFreely = () => {
  until = Date.now() + GRACE_MS;
};

export const leavingFreely = () => Date.now() < until;
