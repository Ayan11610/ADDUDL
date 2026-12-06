// One screening question (pat-Question PAT-05, pat-QuestionIncomplete PAT-06): progress, the
// unanswered alert, the question and its answer control, then Back and Next. Choice questions use the
// board's answer cards; the word, clock and recall tasks have their own controls.
import Alert from '../../components/ui/Alert.jsx';
import Icon from '../../components/ui/Icon.jsx';
import AnswerInput from './AnswerInput.jsx';
import ClockTask from './ClockTask.jsx';
import { FAMILY_NOTE, SECTIONS, questionParts } from './labels.js';
import RecallTask from './RecallTask.jsx';
import WordsTask from './WordsTask.jsx';

const TASKS = { memory_registration: WordsTask, clock: ClockTask, memory_recall: RecallTask };

export default function QuestionStep({ screening }) {
  const { question, questions, index, answers, alert, setAnswer, next, back, questionnaire } = screening;
  const answer = answers[question.question_id];
  const percent = Math.round((index / questions.length) * 100);
  const { lead, title } = questionParts(question);
  const Task = TASKS[question.domain];

  return (
    <div className="qz">
      <div className="row qz-progress">
        <span className="mu">{SECTIONS[question.domain]} · Question {index + 1} of {questions.length}</span>
        <span className="mu">{percent}%</span>
      </div>
      <div className="bar"><div style={{ width: `${percent}%` }} /></div>
      {alert && <Alert tone="er" icon="alert">{alert}</Alert>}
      {lead && <p className="mu qz-lead">{lead}</p>}
      <h1 className="t qz-title" id="qz-title">{title}</h1>
      {Task
        ? <Task answer={answer} onAnswer={setAnswer} words={questionnaire.words} />
        : <AnswerInput question={question} answer={answer} onAnswer={setAnswer} />}
      {answer === 'family_member' && <Alert tone="" icon="alert">{FAMILY_NOTE}</Alert>}
      <div className="row qz-nav">
        <button type="button" className="btn" onClick={back}><Icon name="arrowLeft" />Back</button>
        <button type="button" className="btn bp" onClick={next}><Icon name="arrowRight" />Next</button>
      </div>
    </div>
  );
}
