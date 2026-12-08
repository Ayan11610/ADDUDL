// Contact (pub-Contact, PUB-08). D9 option A: "Send" opens the visitor's email app addressed to the
// support email with the form filled in, then shows PUB-09; ADDS stores nothing. The board's
// placeholder phone row is left out (decided 8 Dec 2026).
import { useNavigate } from 'react-router-dom';
import Field from '../../components/ui/Field.jsx';
import UnsavedChanges from '../../components/ui/UnsavedChanges.jsx';
import useForm from '../../hooks/useForm.js';
import { leaveFreely } from '../../lib/leaving.js';
import { validateContact } from '../../lib/validators.js';
import { SUPPORT_EMAIL } from './siteText.js';

// Long mail links are cut off by some email apps.
const MESSAGE_MAX = 1500;

function mailLink({ name, email, message }) {
  const subject = `ADDS contact: ${name.trim()}`;
  const body = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`;
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactPage() {
  const navigate = useNavigate();
  const form = useForm({ name: '', email: '', message: '' });
  const { bind, errors } = form;

  const send = (event) => {
    event.preventDefault();
    if (!form.check(validateContact)) return;
    leaveFreely();
    window.location.href = mailLink(form.values);
    navigate('/contact/sent');
  };

  return (
    <>
      <UnsavedChanges when={form.dirty} />
      <div className="hd"><h1 className="t">Contact</h1></div>
      <div className="g11">
        <form className="contact-form" onSubmit={send} noValidate>
          <Field id="name" label="Name" error={errors.name}>
            <input {...bind('name')} placeholder="Your name" autoComplete="name" />
          </Field>
          <Field id="email" label="Email" error={errors.email}>
            <input {...bind('email')} type="email" placeholder="name@email.com" autoComplete="email" />
          </Field>
          <Field id="message" label="Message" error={errors.message}>
            <textarea {...bind('message', 'ta')} placeholder="Write your message" maxLength={MESSAGE_MAX} />
          </Field>
          <div><button type="submit" className="btn bp">Send</button></div>
        </form>
        <section className="sec">
          <div className="kv">
            <span>Email</span><div><a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></div>
            <span>Address</span><div>COMSATS University, Wah Campus</div>
          </div>
        </section>
      </div>
    </>
  );
}
