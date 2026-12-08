// Find a doctor, public (pub-FindDoctor PUB-06; decided 6 Dec 2026): the same doctor list as the
// patient's page, open without login. A doctor's name and Book lead to the patient pages, so a
// signed-out visitor logs in first.
import DoctorDirectory from '../booking/DoctorDirectory.jsx';

export default function PublicFindDoctorPage() {
  return (
    <>
      <div className="hd"><h1 className="t">Find a doctor</h1></div>
      <DoctorDirectory />
    </>
  );
}
