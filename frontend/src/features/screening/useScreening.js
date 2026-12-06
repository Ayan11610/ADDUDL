// The screening wizard's state (UC-05, sequence 5.4.5): one question per screen with Back and Next,
// a review before submit, then evaluation. Answers stay in the browser until submit. A Yes in the
// safety check submits at once; the backend then needs only the About you answers.
import { useCallback, useEffect, useState } from 'react';
import { getQuestionnaire, submitScreening } from '../../api/screening.js';

const EMPTY_RECALL = ['', '', ''];

// What stops Next on a question: null when answered, otherwise the message to show.
export function problemOf(question, answer) {
  if (question.domain === 'memory_recall') return null;
  if (answer === undefined || answer === null || answer === '') return 'missing';
  const input = question.options[0]?.input;
  if (input && (answer < question.options[0].min || answer > question.options[0].max)) {
    return `Enter a number from ${question.options[0].min} to ${question.options[0].max}`;
  }
  return null;
}

const unansweredText = (count) => `${count} question${count === 1 ? '' : 's'} unanswered`;

export default function useScreening() {
  const [questionnaire, setQuestionnaire] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [phase, setPhase] = useState('intro');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [alert, setAlert] = useState(null);
  const [fromReview, setFromReview] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    getQuestionnaire().then(setQuestionnaire).catch(() => setLoadFailed(true));
  }, []);

  const questions = questionnaire?.questions ?? [];
  const question = questions[index];

  const setAnswer = useCallback((value) => {
    setAnswers((current) => ({ ...current, [question.question_id]: value }));
    setAlert(null);
  }, [question]);

  const submit = useCallback(async (sent) => {
    setPhase('evaluating');
    try {
      const saved = await submitScreening({
        questionnaire_id: questionnaire.questionnaire_id,
        word_list_version: questionnaire.word_list_version,
        answers: sent,
      });
      setResult(saved);
      setPhase(saved.risk_level ? 'result' : 'deferred');
    } catch (error) {
      if (error.code !== 'INCOMPLETE_RESPONSES') {
        setPhase('unavailable');
        return;
      }
      // PAT-06: back to the first unanswered question, with the count.
      const first = questions.findIndex((item) => error.fields?.[item.question_id]);
      setIndex(Math.max(first, 0));
      setAlert(unansweredText(Object.keys(error.fields ?? {}).length));
      setPhase('question');
    }
  }, [questionnaire, questions]);

  const next = () => {
    let answer = answers[question.question_id];
    if (question.domain === 'memory_recall' && answer === undefined) {
      answer = EMPTY_RECALL;
      setAnswers((current) => ({ ...current, [question.question_id]: answer }));
    }
    const problem = problemOf(question, answer);
    if (problem) {
      setAlert(problem === 'missing' ? unansweredText(1) : problem);
      return;
    }
    setAlert(null);
    if (question.domain === 'red_flag' && answer === 'yes') {
      submit({ ...answers, [question.question_id]: answer });
    } else if (fromReview || index === questions.length - 1) {
      setFromReview(false);
      setPhase('review');
    } else {
      setIndex(index + 1);
    }
  };

  const back = () => {
    setAlert(null);
    if (index === 0) setPhase('intro');
    else setIndex(index - 1);
  };

  const edit = (questionIndex) => {
    setIndex(questionIndex);
    setFromReview(true);
    setPhase('question');
  };

  return {
    questionnaire,
    loadFailed,
    phase,
    index,
    question,
    questions,
    answers,
    alert,
    result,
    start: () => setPhase('question'),
    setAnswer,
    next,
    back,
    edit,
    submit: () => submit(answers),
  };
}
