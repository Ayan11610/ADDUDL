// ScreeningPage (UC-05, sequence 5.4.5): intro (PAT-04), one question per screen (PAT-05, PAT-06),
// review (PAT-07), evaluating (PAT-08), then the result (PAT-09), evaluation deferred (PAT-10) or
// the service unavailable (ERR-07, answers kept for Retry). The intro also links to the patient's
// earlier screenings once there is one (decided 6 Dec 2026; the board shows only Start screening).
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { screeningHistory } from '../../api/screening.js';
import Alert from '../../components/ui/Alert.jsx';
import Icon from '../../components/ui/Icon.jsx';
import CenterState from '../../components/ui/CenterState.jsx';
import QuestionStep from './QuestionStep.jsx';
import ReviewAnswers from './ReviewAnswers.jsx';
import ScreeningResult from './ScreeningResult.jsx';
import useScreening from './useScreening.js';

const MINUTES = 10;

export default function ScreeningPage() {
  const screening = useScreening();
  const { questionnaire, loadFailed, phase } = screening;
  const [hasHistory, setHasHistory] = useState(false);

  useEffect(() => {
    screeningHistory().then((rows) => setHasHistory(rows.length > 0)).catch(() => {});
  }, []);

  if (loadFailed) return <Alert tone="er" icon="alert">Could not reach ADDS. Try again.</Alert>;
  if (!questionnaire) return null;

  if (phase === 'question') return <QuestionStep screening={screening} />;
  if (phase === 'review') return <ReviewAnswers screening={screening} />;
  if (phase === 'result') return <ScreeningResult result={screening.result} />;
  if (phase === 'evaluating') {
    return (
      <CenterState icon="refresh" title="Evaluating answers">
        <div className="bar qz-wait"><div /></div>
      </CenterState>
    );
  }
  if (phase === 'deferred') {
    return (
      <CenterState tone="wa" icon="clock" title="Evaluation pending" text="Answers saved. Result shortly.">
        <Link className="btn" to="/patient">Go to dashboard</Link>
      </CenterState>
    );
  }
  if (phase === 'unavailable') {
    return (
      <CenterState tone="er" icon="list" title="Screening unavailable" text="Answers saved.">
        <button type="button" className="btn bp" onClick={screening.submit}><Icon name="refresh" />Retry</button>
      </CenterState>
    );
  }
  return (
    <CenterState
      icon="list"
      title="Cognitive screening"
      text={`${questionnaire.total_questions} questions · about ${MINUTES} minutes`}
    >
      <button type="button" className="btn bp" onClick={screening.start}><Icon name="arrowRight" />Start screening</button>
      {hasHistory && <Link className="btn" to="/patient/screening/history"><Icon name="clock" />Screening history</Link>}
    </CenterState>
  );
}
