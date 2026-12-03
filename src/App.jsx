import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { UI } from './ui.jsx';
import Sprite from './components/Sprite.jsx';
import { Essence, Header, Hero, KeyFacts, Overview, SubNav } from './components/Top.jsx';
import { Amenities, CtaBand, Location, MasterPlan, Plans, Price, Specs } from './components/Middle.jsx';
import { Disclaimer, Faq, Floating, Footer, Gallery, Lightbox, Modal, Testimonials, Toast, Why } from './components/Bottom.jsx';

export default function App() {
  /* Enquiry modal */
  const [modal, setModal] = useState({ open: false, intent: '', key: 0 });
  const lastFocus = useRef(null);
  const openModal = useCallback((intent) => {
    lastFocus.current = document.activeElement;
    setModal((m) => ({ open: true, intent: intent || '', key: m.key + 1 }));
  }, []);
  const closeModal = useCallback(() => {
    setModal((m) => ({ ...m, open: false }));
    lastFocus.current?.focus?.();
  }, []);

  /* Lightbox */
  const [lb, setLb] = useState(null);
  const lbFocus = useRef(null);
  const openLightbox = useCallback((items, index = 0) => {
    lbFocus.current = document.activeElement;
    setLb({ items, index: Math.max(0, index) });
  }, []);
  const closeLightbox = useCallback(() => {
    setLb(null);
    lbFocus.current?.focus?.();
  }, []);
  const stepLightbox = useCallback((d) => setLb((s) => (s ? { ...s, index: (s.index + d + s.items.length) % s.items.length } : s)), []);

  /* Toast */
  const [toastState, setToast] = useState({ msg: '', visible: false });
  const toastTimer = useRef(null);
  const toast = useCallback((msg) => {
    setToast({ msg, visible: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2200);
  }, []);

  /* Body scroll lock + keyboard, as in the original */
  useEffect(() => {
    document.body.style.overflow = lb || modal.open ? 'hidden' : '';
  }, [lb, modal.open]);

  useEffect(() => {
    const onKey = (e) => {
      if (lb) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
      } else if (modal.open && e.key === 'Escape') {
        closeModal();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lb, modal.open, closeLightbox, stepLightbox, closeModal]);

  /* Reveal on scroll */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-stagger');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const ui = useMemo(() => ({ openModal, openLightbox, toast }), [openModal, openLightbox, toast]);

  return (
    <UI.Provider value={ui}>
      <Sprite />
      <Header />
      <main id="top">
        <Hero />
        <KeyFacts />
        <SubNav />
        <Overview />
        <Essence />
        <Plans />
        <MasterPlan />
        <Amenities />
        <CtaBand />
        <Location />
        <Specs />
        <Price />
        <Gallery />
        <Why />
        <Testimonials />
        <Faq />
        <Disclaimer />
      </main>
      <Footer />
      <Floating />
      <Modal open={modal.open} intent={modal.intent} formKey={modal.key} onClose={closeModal} />
      <Lightbox state={lb} onClose={closeLightbox} onStep={stepLightbox} />
      <Toast msg={toastState.msg} visible={toastState.visible} />
    </UI.Provider>
  );
}
