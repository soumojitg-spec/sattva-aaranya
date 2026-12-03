import { useCallback, useEffect, useMemo, useState } from 'react';
import { Drawer, UI2 } from './Form2.jsx';
import {
  Amenities2, Enquire2, Faq2, Floating2, Footer2, Gallery2, Header2, Hero2, Intro2,
  Lightbox2, Location2, MasterPlan2, Pricing2, Quote2, Residences2, Reviews2, Specs2, Why2,
} from './Sections2.jsx';

/* Landing page, version 2 */
export default function App2() {
  const [drawer, setDrawer] = useState({ intent: null, nonce: 0 });
  const [lb, setLb] = useState(null);

  const openEnquiry = useCallback((intent = 'General enquiry') => setDrawer((d) => ({ intent, nonce: d.nonce + 1 })), []);
  const closeEnquiry = useCallback(() => setDrawer((d) => ({ ...d, intent: null })), []);
  const openLightbox = useCallback((items, index = 0) => setLb({ items, index }), []);
  const closeLightbox = useCallback(() => setLb(null), []);
  const step = useCallback((d) => setLb((s) => (s ? { ...s, index: (s.index + d + s.items.length) % s.items.length } : s)), []);

  // Scroll lock and keyboard
  useEffect(() => {
    document.body.style.overflow = lb || drawer.intent != null ? 'hidden' : '';
  }, [lb, drawer.intent]);
  useEffect(() => {
    const onKey = (e) => {
      if (lb) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      } else if (drawer.intent != null && e.key === 'Escape') closeEnquiry();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lb, drawer.intent, closeLightbox, step, closeEnquiry]);

  // Reveal on scroll
  useEffect(() => {
    const els = document.querySelectorAll('.lx-reveal');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const ui = useMemo(() => ({ openEnquiry, openLightbox }), [openEnquiry, openLightbox]);

  return (
    <UI2.Provider value={ui}>
      <Header2 />
      <main>
        <Hero2 />
        <Intro2 />
        <Quote2 />
        <Residences2 />
        <MasterPlan2 />
        <Amenities2 />
        <Location2 />
        <Specs2 />
        <Pricing2 />
        <Gallery2 />
        <Why2 />
        <Reviews2 />
        <Enquire2 />
        <Faq2 />
      </main>
      <Footer2 />
      <Floating2 />
      <Drawer intent={drawer.intent} nonce={drawer.nonce} onClose={closeEnquiry} />
      <Lightbox2 state={lb} onClose={closeLightbox} onStep={step} />
    </UI2.Provider>
  );
}
