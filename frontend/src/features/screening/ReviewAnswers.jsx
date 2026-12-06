// Review answers (pat-ScreeningReview PAT-07): every answer with Edit, then Submit. The word
// learning task has no Edit: going back to it would show the words again before the recall.
import { answerText, questionParts } from './labels.js';

export default function ReviewAnswers({ screening }) {
  const { questions, answers, edit, submit } = screening;

  return (
    <>
      <div className="hd">
        <h1 className="t">Review answers</h1>
        <div className="row">
          <button type="button" className="btn bp" onClick={submit}>Submit</button>
        </div>
      </div>
      <section className="sec tscroll">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Question</th>
              <th>Answer</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {questions.map((question, position) => (
              <tr key={question.question_id}>
                <td>{position + 1}</td>
                <td className="qz-cell">{questionParts(question).title}</td>
                <td>{answerText(question, answers[question.question_id])}</td>
                <td>
                  {question.domain !== 'memory_registration' && (
                    <button type="button" className="btn" onClick={() => edit(position)}>Edit</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
