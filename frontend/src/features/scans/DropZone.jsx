// The drop zone (pat-Upload PAT-15): drop a file or choose one. After a rejection (PAT-18, PAT-19) it
// turns red with the file's name and "Choose another".
import { useRef, useState } from 'react';
import Icon from '../../components/ui/Icon.jsx';

export default function DropZone({ onFile, rejected }) {
  const input = useRef(null);
  const [over, setOver] = useState(false);

  const drop = (event) => {
    event.preventDefault();
    setOver(false);
    const file = event.dataTransfer.files[0];
    if (file) onFile(file);
  };

  const icon = rejected ? (rejected.step === 'size' ? 'alert' : 'x') : 'upload';
  return (
    <div
      className={['dz', rejected ? 'er' : '', over ? 'over' : ''].filter(Boolean).join(' ')}
      onDragOver={(event) => { event.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={drop}
    >
      <div className={rejected ? 'ei er' : 'ei'}>
        <Icon name={icon} big />
      </div>
      <b>{rejected ? rejected.file.name : 'Drop file or browse'}</b>
      <button type="button" className="btn bp" onClick={() => input.current.click()}>
        {rejected ? 'Choose another' : 'Choose file'}
      </button>
      <input
        ref={input}
        type="file"
        accept=".png,.jpg,.jpeg,image/png,image/jpeg"
        hidden
        onChange={(event) => {
          if (event.target.files[0]) onFile(event.target.files[0]);
          event.target.value = '';
        }}
      />
    </div>
  );
}
