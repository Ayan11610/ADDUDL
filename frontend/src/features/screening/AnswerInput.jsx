// The answer control of a plain question: the board's answer cards for a few choices, a list for
// the month and day of week (no date picker, so today's date is never shown), a number box for
// years of education, the year and the date.
const CARD_LIMIT = 4;

export default function AnswerInput({ question, answer, onAnswer }) {
  const { options } = question;

  if (options[0]?.input === 'number') {
    return (
      <input
        className={answer === undefined || answer === '' ? 'in qz-in' : 'in qz-in v'}
        type="number"
        inputMode="numeric"
        min={options[0].min}
        max={options[0].max}
        aria-labelledby="qz-title"
        value={answer ?? ''}
        onChange={(event) => onAnswer(event.target.value === '' ? '' : Number(event.target.value))}
      />
    );
  }

  if (options.length > CARD_LIMIT) {
    return (
      <select
        className={answer === undefined ? 'in qz-in' : 'in qz-in v'}
        aria-labelledby="qz-title"
        value={answer ?? ''}
        onChange={(event) => {
          const picked = options.find((option) => String(option.value) === event.target.value);
          onAnswer(picked?.value);
        }}
      >
        <option value="" disabled>Choose</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    );
  }

  return (
    <div className="qz-options" role="radiogroup" aria-labelledby="qz-title">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={answer === option.value}
          className={answer === option.value ? 'opt on' : 'opt'}
          onClick={() => onAnswer(option.value)}
        >
          <span className="rd" />
          {option.label}
        </button>
      ))}
    </div>
  );
}
