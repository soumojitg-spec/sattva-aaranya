import { createContext, useContext, useEffect, useRef, useState } from 'react';

/* openModal(intent), openLightbox(items, index), toast(message) */
export const UI = createContext(null);
export const useUI = () => useContext(UI);

/* <Ic n="phone" /> renders <svg class="ic"><use href="#i-phone"/></svg> from the sprite */
export function Ic({ n, className = '' }) {
  return <svg className={`ic${className ? ` ${className}` : ''}`}><use href={`#i-${n}`} /></svg>;
}

/* Anchor that opens the enquiry modal, like data-modal-open in the original */
export function ModalLink({ intent, className, children, href = '#enquire' }) {
  const { openModal } = useUI();
  return (
    <a href={href} className={className} onClick={(e) => { e.preventDefault(); document.body.classList.remove('nav-open'); openModal(intent); }}>
      {children}
    </a>
  );
}

/* Number that counts up once when scrolled into view (same easing as the original) */
export function CountUp({ to, as: Tag = 'span' }) {
  const ref = useRef(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let t0 = null;
        const step = (t) => {
          if (!t0) t0 = t;
          const p = Math.min((t - t0) / 1400, 1);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        setN(0);
        raf = requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <Tag ref={ref} data-count={to}>{n}</Tag>;
}
