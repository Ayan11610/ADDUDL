// How it works (pub-HowItWorks, PUB-03): the five steps of the pipeline and the board's static
// example output.
import Icon from '../../components/ui/Icon.jsx';
import ExampleBars from './ExampleBars.jsx';

const STEPS = [
  { icon: 'list', label: 'Screening' },
  { icon: 'upload', label: 'Upload MRI' },
  { icon: 'brain', label: 'AI analysis' },
  { icon: 'user', label: 'Doctor review' },
  { icon: 'file', label: 'Report' },
];

export default function HowItWorksPage() {
  return (
    <>
      <div className="hd"><h1 className="t">How it works</h1></div>
      <div className="steps5">
        {STEPS.map(({ icon, label }, index) => (
          <section key={label} className="sec">
            <div className="mu site-num">{String(index + 1).padStart(2, '0')}</div>
            <div className="ei site-icon"><Icon name={icon} big /></div>
            <b>{label}</b>
          </section>
        ))}
      </div>
      <section className="sec">
        <div className="sh">Example output</div>
        <ExampleBars tight />
      </section>
    </>
  );
}
