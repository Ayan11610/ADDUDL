// Mini-Cog-style word registration: show the three words, then the patient types them back from
// memory, up to three tries. The answer is the number of tries; the words are not shown again
// once learned, so the recall later in the screening stays a memory task.
import { useState } from 'react';

const MAX_TRIES = 3;
const EMPTY = ['', '', ''];

const sameWords = (typed, words) => {
  const left = words.map((word) => word.toLowerCase());
  return typed.every((entry) => {
    const at = left.indexOf(entry.trim().toLowerCase());
    if (at === -1) return false;
    left.splice(at, 1);
    return true;
  });
};

export default function WordsTask({ answer, onAnswer, words }) {
  const [typing, setTyping] = useState(false);
  const [tries, setTries] = useState(1);
  const [typed, setTyped] = useState(EMPTY);

  if (answer) {
    return <p className="qz-text">Done. Keep these words in mind: you will be asked for them later.</p>;
  }

  if (!typing) {
    return (
      <>
        <p className="qz-text">
          {tries === 1
            ? 'Read these three words and remember them. You will be asked for them again later.'
            : `Not quite. Read the words again (try ${tries} of ${MAX_TRIES}).`}
        </p>
        <div className="qz-words">
          {words.map((word) => <span key={word}>{word}</span>)}
        </div>
        <div className="row">
          <button type="button" className="btn" onClick={() => setTyping(true)}>I have read them</button>
        </div>
      </>
    );
  }

  const check = () => {
    if (sameWords(typed, words) || tries === MAX_TRIES) {
      onAnswer({ tries });
      return;
    }
    setTries(tries + 1);
    setTyped(EMPTY);
    setTyping(false);
  };

  return (
    <>
      <p className="qz-text">Type the three words.</p>
      <div className="qz-fields">
        {typed.map((value, position) => (
          <input
            // The three boxes never change order, so the position is a stable key.
            key={position}
            className={value ? 'in v' : 'in'}
            aria-label={`Word ${position + 1}`}
            autoComplete="off"
            value={value}
            onChange={(event) => setTyped(typed.map((old, at) => (at === position ? event.target.value : old)))}
          />
        ))}
      </div>
      <div className="row">
        <button type="button" className="btn" onClick={check}>Check</button>
      </div>
    </>
  );
}
