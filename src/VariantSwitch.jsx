import { useEffect, useRef, useState } from 'react';

/*
 * Small dropdown to switch between landing-page versions.
 * Version 1 = ?v=1 (default), version 2 = ?v=2. Each version styles
 * the .vswitch classes in its own stylesheet.
 */
export const VERSIONS = [1, 2];

export default function VariantSwitch({ current }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('click', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={`vswitch${open ? ' is-open' : ''}`} ref={ref}>
      <span className="vswitch__label">Page</span>
      <button
        type="button"
        className="vswitch__btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`Landing page version ${current}. Choose a version`}
        onClick={() => setOpen((o) => !o)}
      >
        {current}
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <ul className="vswitch__menu" role="menu">
        {VERSIONS.map((n) => (
          <li key={n} role="none">
            <a
              role="menuitem"
              href={`?v=${n}`}
              className={n === current ? 'is-current' : undefined}
              aria-current={n === current ? 'page' : undefined}
            >
              {n}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
