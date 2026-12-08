// Medical disclaimer, Privacy policy and Terms of use (pub-Disclaimer PUB-10, pub-Privacy PUB-11,
// pub-Terms PUB-12): five numbered clauses in one section. Text: D17 draft (siteText.js).
import { LEGAL, LEGAL_UPDATED } from './siteText.js';

export default function LegalPage({ page }) {
  const { title, clauses } = LEGAL[page];
  return (
    <>
      <div className="hd">
        <div>
          <h1 className="t">{title}</h1>
          <div className="sub">{LEGAL_UPDATED}</div>
        </div>
      </div>
      <section className="sec legal">
        {clauses.map(([heading, text], index) => (
          <div key={heading} className="clause">
            <b>{index + 1}. {heading}</b>
            {Array.isArray(text)
              ? <ul className="mu">{text.map((line) => <li key={line}>{line}</li>)}</ul>
              : <div className="mu">{text}</div>}
          </div>
        ))}
      </section>
    </>
  );
}
