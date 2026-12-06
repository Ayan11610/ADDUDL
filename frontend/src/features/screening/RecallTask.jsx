// Mini-Cog-style recall: the three words learned earlier, typed from memory in any order. A box
// may stay empty when a word is forgotten.
const EMPTY = ['', '', ''];

export default function RecallTask({ answer, onAnswer }) {
  const typed = answer ?? EMPTY;

  return (
    <>
      <p className="qz-text">Leave a box empty if you cannot remember a word.</p>
      <div className="qz-fields">
        {typed.map((value, position) => (
          <input
            // The three boxes never change order, so the position is a stable key.
            key={position}
            className={value ? 'in v' : 'in'}
            aria-label={`Word ${position + 1}`}
            autoComplete="off"
            value={value}
            onChange={(event) => onAnswer(typed.map((old, at) => (at === position ? event.target.value : old)))}
          />
        ))}
      </div>
    </>
  );
}
