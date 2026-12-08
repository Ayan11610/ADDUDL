// Landing page (Main, PUB-01). The result card is the board's static marketing example (SCREENS.md),
// not a real record. "Start screening" opens the patient's screening, which asks a signed-out
// visitor to log in first.
import { Link } from 'react-router-dom';
import Icon from '../../components/ui/Icon.jsx';
import StepBar from '../../components/ui/StepBar.jsx';
import ExampleBars from './ExampleBars.jsx';

const PIPELINE = ['Screening', 'MRI', 'AI', 'Review', 'Report'];

export default function HomePage() {
  return (
    <div className="hero">
      <div className="hero-copy">
        <h1 className="hero-title">Early Alzheimer&apos;s screening from brain MRI.</h1>
        <div className="mu hero-sub">Screen, scan, and get a doctor-reviewed result.</div>
        <div className="row">
          <Link className="btn bp" to="/patient/screening"><Icon name="arrowRight" />Start screening</Link>
          <Link className="btn" to="/for-doctors">For doctors</Link>
        </div>
        <div className="row hero-stats">
          <div><b>4</b><span className="mu">Stages detected</span></div>
          <div><b>100%</b><span className="mu">Doctor reviewed</span></div>
        </div>
      </div>
      <section className="sec hero-card" aria-label="Example result">
        <div className="row hero-card-head">
          <b>Result · A-2041</b>
          <span className="s ok"><i />Reviewed</span>
        </div>
        <div className="sl">Prediction</div>
        <div className="row hero-pred">
          <span>EMCI</span>
          <span className="mu">87.4% confidence</span>
        </div>
        <ExampleBars />
        <div className="hero-steps">
          <StepBar steps={PIPELINE} current={4} />
        </div>
      </section>
    </div>
  );
}
