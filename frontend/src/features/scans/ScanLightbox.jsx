// Full-screen image (cmp-Lightbox CMP-15): the scan ID, Download and Close at the top; zoom with the
// mouse wheel, a pinch or the − / + buttons, and drag to move a zoomed image (decided 6 Dec 2026).
// Escape closes it. The heatmap overlay is 8th semester.
import { useEffect, useRef, useState } from 'react';
import Icon from '../../components/ui/Icon.jsx';

const MIN = 1;
const MAX = 6;
const STEP = 0.5;
const clamp = (value) => Math.min(MAX, Math.max(MIN, value));

export default function ScanLightbox({ url, label, downloadName, onClose }) {
  const [view, setView] = useState({ zoom: 1, x: 0, y: 0 });
  const pointers = useRef(new Map());
  const pinch = useRef(null);

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  // Back at 1× the image is centred again.
  const zoomTo = (zoom) => setView((old) => (clamp(zoom) === 1 ? { zoom: 1, x: 0, y: 0 } : { ...old, zoom: clamp(zoom) }));

  const onWheel = (event) => zoomTo(view.zoom * (event.deltaY < 0 ? 1.15 : 1 / 1.15));

  const onDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
  };

  const onMove = (event) => {
    const last = pointers.current.get(event.pointerId);
    if (!last) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch.current) zoomTo(view.zoom * (distance / pinch.current));
      pinch.current = distance;
    } else if (view.zoom > 1) {
      setView((old) => ({ ...old, x: old.x + event.clientX - last.x, y: old.y + event.clientY - last.y }));
    }
  };

  const onUp = (event) => {
    pointers.current.delete(event.pointerId);
    pinch.current = null;
  };

  return (
    <div className="lbx" role="dialog" aria-modal="true" aria-label={`Scan ${label}`}>
      <div className="row lbx-bar">
        <span>{label}</span>
        <div className="row">
          <button type="button" className="btn bi" aria-label="Zoom out" onClick={() => zoomTo(view.zoom - STEP)} disabled={view.zoom <= MIN}><Icon name="minus" /></button>
          <button type="button" className="btn bi" aria-label="Zoom in" onClick={() => zoomTo(view.zoom + STEP)} disabled={view.zoom >= MAX}><Icon name="plus" /></button>
          <a className="btn bi" href={url} download={downloadName} aria-label="Download"><Icon name="download" /></a>
          <button type="button" className="btn bi" aria-label="Close" onClick={onClose} autoFocus><Icon name="x" /></button>
        </div>
      </div>
      <div
        className={view.zoom > 1 ? 'lbx-stage moving' : 'lbx-stage'}
        onWheel={onWheel}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <img
          src={url}
          alt={`MRI scan ${label}`}
          draggable={false}
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}
        />
      </div>
    </div>
  );
}
