// FAQ (pub-Faq, PUB-07): the board's six questions; each opens its answer (D17 draft text).
import { useState } from 'react';
import Icon from '../../components/ui/Icon.jsx';
import { FAQ } from './siteText.js';

export default function FaqPage() {
  const [open, setOpen] = useState(null);

  return (
    <>
      <div className="hd"><h1 className="t">FAQ</h1></div>
      <section className="sec faq">
        {FAQ.map(([question, answer], index) => {
          const shown = open === index;
          return (
            <div key={question}>
              <button
                type="button"
                className="li faq-q"
                aria-expanded={shown}
                aria-controls={`faq-${index}`}
                onClick={() => setOpen(shown ? null : index)}
              >
                <b>{question}</b>
                <span className="x"><Icon name={shown ? 'minus' : 'plus'} /></span>
              </button>
              {shown && <div id={`faq-${index}`} className="mu faq-a">{answer}</div>}
            </div>
          );
        })}
      </section>
    </>
  );
}
