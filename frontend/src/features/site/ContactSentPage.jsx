// Contact form sent (pub-ContactSent, PUB-09). The message went through the visitor's email app
// (D9 option A); ADDS stores nothing.
import { Link } from 'react-router-dom';
import Icon from '../../components/ui/Icon.jsx';

export default function ContactSentPage() {
  return (
    <div className="ec">
      <div className="ei ok"><Icon name="check" big /></div>
      <p className="et">Message sent</p>
      <div className="mu ec-sub">We&apos;ll reply by email.</div>
      <div className="row ec-actions">
        <Link className="btn" to="/">Back to home</Link>
      </div>
    </div>
  );
}
