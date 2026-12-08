// For doctors (pub-ForDoctors, PUB-05). The case table is the board's static example, not real
// patients. "Apply as doctor" opens doctor registration (SCREENS.md).
import { Link } from 'react-router-dom';
import StageMark from './StageMark.jsx';

const CASES = [
  { initials: 'AR', name: 'Ahmed Raza', tone: 'a1', stage: 'EMCI', reviewed: false },
  { initials: 'NA', name: 'Nasreen Akhtar', tone: 'a3', stage: 'LMCI', reviewed: false },
  { initials: 'TM', name: 'Tariq Mehmood', tone: 'a2', stage: 'CN', reviewed: true },
  { initials: 'SJ', name: 'Saima Javed', tone: 'a1', stage: 'MCI', reviewed: true },
  { initials: 'IQ', name: 'Imran Qureshi', tone: 'a0', stage: 'EMCI', reviewed: true },
];

export default function ForDoctorsPage() {
  return (
    <div className="g11 site-split">
      <div className="site-pitch">
        <h1 className="t">Review AI-assisted MRI cases in one place.</h1>
        <div className="row">
          <Link className="btn bp" to="/register/doctor">Apply as doctor</Link>
          <Link className="btn" to="/login">Log in</Link>
        </div>
      </div>
      <section className="sec" aria-label="Example cases">
        <table>
          <thead><tr><th>Patient</th><th>Prediction</th><th>Status</th></tr></thead>
          <tbody>
            {CASES.map(({ initials, name, tone, stage, reviewed }) => (
              <tr key={name}>
                <td><div className="who"><div className={`av s ${tone}`}>{initials}</div>{name}</div></td>
                <td><StageMark code={stage} /></td>
                <td>
                  {reviewed
                    ? <span className="s ok"><i />Reviewed</span>
                    : <span className="s n"><i />Pending review</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
