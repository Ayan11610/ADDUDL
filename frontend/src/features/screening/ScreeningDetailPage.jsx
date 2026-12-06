// Screening detail (pat-ScreeningDetail PAT-12): read-only risk level, MRI recommended and question
// count (the score is not shown, decided 6 Dec 2026), then the answers. "Duration" is not in the ERD and "Download" is 8th semester (reports); both are left out.
// A screening whose evaluation was deferred is evaluated again when it is opened (backend). A back
// button to the history sits where the board's Download was (decided 6 Dec 2026).
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getScreening } from '../../api/screening.js';
import Alert from '../../components/ui/Alert.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { formatDate } from '../../lib/format.js';
import StatTile from '../dashboard/StatTile.jsx';
import { answerText, questionParts, riskOf } from './labels.js';

export default function ScreeningDetailPage() {
  const { screeningId } = useParams();
  const [screening, setScreening] = useState(null);
  const [failure, setFailure] = useState(null);

  useEffect(() => {
    getScreening(screeningId)
      .then(setScreening)
      .catch((error) => setFailure(error.detail ?? 'Could not reach ADDS. Try again.'));
  }, [screeningId]);

  if (failure) return <Alert tone="er" icon="alert">{failure}</Alert>;
  if (!screening) return null;
  return (
    <>
      <div className="hd">
        <div>
          <div className="bc"><Link to="/patient/screening/history">Screening history</Link> /</div>
          <h1 className="t">Screening · {formatDate(screening.screened_at)}</h1>
        </div>
        <div className="row">
          <Link className="btn" to="/patient/screening/history"><Icon name="arrowLeft" />Back to history</Link>
        </div>
      </div>
      <div className="st">
        <StatTile hero label="Risk level" icon="alert" value={riskOf(screening.risk_level).label} />
        <StatTile
          label="MRI recommended"
          icon="chart"
          value={screening.mri_recommended === null ? '—' : screening.mri_recommended ? 'Yes' : 'No'}
        />
        <StatTile label="Questions" icon="list" value={screening.question_count} />
      </div>
      <section className="sec tscroll">
        <div className="sh">Answers</div>
        <table>
          <thead>
            <tr>
              <th>Question</th>
              <th>Answer</th>
            </tr>
          </thead>
          <tbody>
            {screening.answers.map((row) => (
              <tr key={row.question_id}>
                <td className="qz-cell">{questionParts(row).title}</td>
                <td>{answerText(row, row.answer)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
