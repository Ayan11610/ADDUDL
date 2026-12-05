// Confirmation dialog (cmp-Dialogs1, err-SessionWarning): title, one line of text, actions.
export default function Dialog({ title, text, children }) {
  return (
    <div className="ov">
      <div className="dl" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <p className="et dl-title" id="dialog-title">{title}</p>
        <div className="mu">{text}</div>
        <div className="row dl-actions">{children}</div>
      </div>
    </div>
  );
}
