// About ADDS (pub-About, PUB-02): what ADDS does and the project team, as the board lists them.
import Icon from '../../components/ui/Icon.jsx';

const FEATURES = [
  { icon: 'list', title: 'Screening', text: 'Short cognitive questionnaire.' },
  { icon: 'brain', title: 'MRI analysis', text: 'Four-stage deep learning model.' },
  { icon: 'user', title: 'Doctor review', text: 'Every result is reviewed.' },
];

const TEAM = [
  { initials: 'SZ', name: 'Syeda Ishwah Zahra', role: 'FA23-BSE-009' },
  { initials: 'ZS', name: 'Zainab Shehzadi', role: 'FA23-BSE-117' },
  { initials: 'MB', name: 'Dr. Muhammad Bilal', role: 'Supervisor' },
];

export default function AboutPage() {
  return (
    <>
      <div className="hd"><h1 className="t">About ADDS</h1></div>
      <div className="g3">
        {FEATURES.map(({ icon, title, text }) => (
          <section key={title} className="sec">
            <div className="ei site-icon top"><Icon name={icon} big /></div>
            <b>{title}</b>
            <div className="mu site-text">{text}</div>
          </section>
        ))}
      </div>
      <section className="sec">
        <div className="sh">Team</div>
        {TEAM.map(({ initials, name, role }) => (
          <div key={name} className="li">
            <div className="av g">{initials}</div>
            <div><b>{name}</b><small>{role}</small></div>
          </div>
        ))}
      </section>
    </>
  );
}
