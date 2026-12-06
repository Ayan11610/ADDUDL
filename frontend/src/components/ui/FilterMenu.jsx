// Filter chip (adm-Users "Status ⌄", pat-FindDoctor "Specialty"). Opens a small menu card under the
// chip with the options; the chosen one is ticked (decided 5 Dec 2026: no board shows it open).
// Closes on a choice, a click outside or Escape.
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

export default function FilterMenu({ label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const chosen = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => {
      if (event.key === 'Escape' || (event.type === 'mousedown' && !box.current.contains(event.target))) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  const choose = (option) => {
    setOpen(false);
    onChange(option.value);
  };

  return (
    <div className="filter" ref={box}>
      <button type="button" className="chip" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {chosen.value ? `${label} · ${chosen.label}` : label}
        <Icon name="chevron" />
      </button>
      {open && (
        <div className="menu" role="menu">
          {options.map((option) => (
            <button
              type="button"
              role="menuitemradio"
              aria-checked={option === chosen}
              className={option === chosen ? 'on' : ''}
              key={option.label}
              onClick={() => choose(option)}
            >
              {option.label}
              {option === chosen && <Icon name="check" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
