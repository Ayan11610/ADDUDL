// Display text for the screening: section names, risk levels and how a saved answer reads.

export const SECTIONS = {
  context: 'About you',
  red_flag: 'Safety check',
  memory_registration: 'Remember these words',
  ad8: 'Memory and daily life',
  clock: 'Clock',
  orientation: "Today's date",
  memory_recall: 'Recall',
  risk_factor: 'Health background',
};

export const FAMILY_NOTE = 'For the memory, clock and date tasks, please let the patient answer by themselves.';
export const DISCLAIMER = 'This screening is a decision-support tool and does not replace a professional medical diagnosis.';

// Risk chips as the history board draws them: Low green, Moderate sand; High and Urgent red.
const RISKS = {
  LOW: { label: 'Low', tone: 'ok' },
  MODERATE: { label: 'Moderate', tone: 'n' },
  HIGH: { label: 'High', tone: 'er' },
  URGENT: { label: 'Urgent', tone: 'er' },
};
const PENDING = { label: 'Pending', tone: 'g' };

export const riskOf = (level) => RISKS[level] ?? PENDING;

// The AD8 questions share one lead-in; the screen shows it once above the area being asked about.
const AD8_SPLIT = ' problems in ';

export function questionParts(question) {
  if (question.domain !== 'ad8') return { lead: null, title: question.question_text };
  const [lead, area] = question.question_text.split(AD8_SPLIT);
  return { lead: `${lead}${AD8_SPLIT.trimEnd()}…`, title: area.charAt(0).toUpperCase() + area.slice(1) };
}

function clockText({ hour, minute }) {
  const hours = Math.floor(hour) || 12;
  return `${hours}:${String(minute).padStart(2, '0')}`;
}

export function answerText(question, answer) {
  if (answer === undefined || answer === null || answer === '') return '—';
  if (question.domain === 'memory_registration') {
    return `Learned in ${answer.tries} ${answer.tries === 1 ? 'try' : 'tries'}`;
  }
  if (question.domain === 'clock') return clockText(answer);
  if (question.domain === 'memory_recall') return answer.filter((word) => word.trim()).join(', ') || '—';
  const option = question.options.find((item) => item.value === answer);
  return option ? option.label : String(answer);
}
