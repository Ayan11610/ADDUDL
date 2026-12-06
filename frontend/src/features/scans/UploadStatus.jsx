// The file being sent (pat-Uploading PAT-16) and, once sent, the validation steps (pat-Validating
// PAT-17): file format, image readable, brain MRI check (D2). The backend runs the checks in one go,
// so they show as checking until its answer arrives.
import Icon from '../../components/ui/Icon.jsx';
import { megabytes } from './useUpload.js';

const STEPS = ['File format', 'Image readable', 'Brain MRI check'];

export default function UploadStatus({ state, onCancel }) {
  const { file, loaded } = state;
  const validating = state.phase === 'validating';
  const percent = validating ? 100 : Math.round((loaded / file.size) * 100);

  return (
    <>
      <section className="sec">
        <div className="row">
          <div className="ei up-ei"><Icon name="file" /></div>
          <div className="up-file">
            <div className="row up-head">
              <b>{file.name}</b>
              <span className="mu">
                {validating ? 'Uploaded' : `${percent}% · ${megabytes(loaded).replace(' MB', '')} of ${megabytes(file.size)}`}
              </span>
            </div>
            <div className="bar"><div style={{ width: `${percent}%` }} /></div>
          </div>
        </div>
      </section>
      {validating ? (
        <section className="sec">
          {STEPS.map((step) => (
            <div className="li" key={step}>
              <Icon name="refresh" />
              <div><b>{step}</b></div>
              <div className="x"><span className="s n"><i />Checking</span></div>
            </div>
          ))}
        </section>
      ) : (
        <div>
          <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        </div>
      )}
    </>
  );
}
