import { useEffect, useRef, useState } from 'react';
import { FAQS, GALLERY, IMG, STEPS, WHY, wa } from '../data.jsx';
import { CountUp, Ic, ModalLink, useUI } from '../ui.jsx';
import LeadForm from './LeadForm.jsx';

const LH = 'https://livinghomez.com';
const WA_LINK = 'https://wa.me/919535771316?text=Hi%2C%20I%27m%20interested%20in%20Sattva%20Aaranya.';

const GAL_FILTERS = [['all', 'All'], ['ext', 'Exteriors'], ['int', 'Interiors'], ['site', 'Site Progress']];

export function Gallery() {
  const { openLightbox } = useUI();
  const [filter, setFilter] = useState('all');
  const visible = GALLERY.filter((g) => filter === 'all' || g.cat === filter);

  const open = (g) => openLightbox(visible.map((x) => ({ src: IMG + x.img, cap: x.cap })), visible.indexOf(g));

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <header className="sec-head reveal">
          <div>
            <p className="eyebrow">Gallery</p>
            <h2 className="h2">A closer look at <em>Aaranya</em></h2>
          </div>
          <div className="gal-filters" role="tablist" aria-label="Gallery filter">
            {GAL_FILTERS.map(([k, label]) => (
              <button key={k} className={`chip${filter === k ? ' is-active' : ''}`} onClick={() => setFilter(k)}>{label}</button>
            ))}
          </div>
        </header>

        <div className={`gal-grid reveal${filter !== 'all' ? ' is-filtered' : ''}`} id="galGrid">
          {GALLERY.map((g) => (
            <button
              key={g.img}
              className={`gal${g.size ? ` gal--${g.size}` : ''}${filter !== 'all' && g.cat !== filter ? ' is-hidden' : ''}`}
              data-cat={g.cat}
              data-cap={g.cap}
              onClick={() => open(g)}
            >
              <img src={IMG + g.img} alt={g.alt} loading="lazy" width={g.w} height={g.h} />
              {g.cat === 'site' && <span className="gal__badge">Oct 2026</span>}
            </button>
          ))}
        </div>
        <p className="fineprint">Renders are artistic impressions by the developer. Site photographs from the developer’s October 2026 construction update.</p>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="section why" id="why">
      <div className="container">
        <div className="why__top">
          <header className="reveal">
            <p className="eyebrow eyebrow--light">Why Choose Living Homez</p>
            <h2 className="h2 h2--light">A home partner you can <em>truly rely on</em></h2>
            <p className="why__lead">Living Homez, a venture of PJR Ventures LLP, helps families and investors find properties they are proud to own. We pair deep local market knowledge with honest advice.</p>
          </header>
          <ul className="why__stats reveal-stagger">
            <li><strong><CountUp to={500} />+</strong><span>Happy families</span></li>
            <li><strong><CountUp to={12} /></strong><span>Years of trust</span></li>
            <li><strong>4.9<Ic n="star" className="ic--star" /></strong><span>Client rating</span></li>
          </ul>
        </div>

        <div className="why__grid reveal-stagger">
          {WHY.map(([icon, title, text]) => (
            <article className="why-card" key={title}><Ic n={icon} className="ic--lg" /><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>

        <div className="steps reveal">
          <h3 className="steps__title">How to book your home at Aaranya</h3>
          <ol className="steps__list">
            {STEPS.map(([n, title, text]) => (
              <li key={n}><span className="steps__n">{n}</span><div><h4>{title}</h4><p>{text}</p></div></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section testimonials" id="reviews">
      <div className="container">
        <header className="sec-head sec-head--center reveal">
          <p className="eyebrow">Buyer Stories</p>
          <h2 className="h2">What our <em>homeowners</em> say</h2>
          <p>Genuine reviews from Living Homez buyers will appear here.</p>
        </header>
        <div className="t-grid reveal-stagger">
          {[0, 1, 2].map((i) => (
            <article className="t-card t-card--placeholder" aria-label="Review placeholder" key={i}>
              <Ic n="quote" className="ic--quote" />
              <div className="sk sk--line" /><div className="sk sk--line" /><div className="sk sk--line sk--short" />
              <div className="t-card__who"><div className="sk sk--avatar" /><div><div className="sk sk--name" /><div className="sk sk--meta" /></div></div>
              <p className="t-card__note">Reserved for a verified buyer review</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="container faq__grid">
        <div className="faq__list reveal">
          <p className="eyebrow">FAQs</p>
          <h2 className="h2">Frequently asked <em>questions</em></h2>
          <div className="acc">
            {FAQS.map(([q, a], i) => (
              <details className="acc__item" key={q} open={i === 0}>
                <summary>{q}<Ic n="plus" /></summary>
                <div className="acc__body"><p>{a}</p></div>
              </details>
            ))}
          </div>
        </div>

        <aside className="faq__form card-form card-form--sticky reveal" aria-labelledby="visitTitle">
          <div className="card-form__head">
            <p className="eyebrow">Free Site Visit</p>
            <h2 id="visitTitle">Plan your visit to Aaranya</h2>
            <p>Pick a day and a Living Homez advisor will confirm it on WhatsApp.</p>
          </div>
          <LeadForm variant="visit" />
          <div className="card-form__alt">
            <a href="tel:+919535771316"><Ic n="phone" />+91 95357 71316</a>
            <a href={wa()} target="_blank" rel="noopener"><Ic n="whatsapp" />WhatsApp</a>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function Disclaimer() {
  return (
    <section className="disclaimer" aria-label="Disclaimer">
      <div className="container">
        <p><strong>Disclaimer:</strong> Living Homez (PJR Ventures LLP) is a RERA-registered real estate agent (PRM/KA/RERA/1251/309/AG/260916/007852) and not the developer of this project. Project information, images, floor plans and amenities are sourced from the developer’s published material and are indicative. Renders are artistic impressions. Prices, areas, specifications and timelines are subject to change. Please verify all details with the developer and the official RERA records before purchase.</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={`${IMG}lh-logo-light.png`} alt="Living Homez" width="180" height="59" loading="lazy" />
          <p>A venture of PJR Ventures LLP — premium homes, plots, villas and commercial spaces, matched with honest guidance.</p>
          <p className="footer__tagline">Your Dream Home, Our Commitment</p>
          <p className="footer__rera">RERA Karnataka: PRM/KA/RERA/1251/309/AG/260916/007852</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href={`${LH}/`}>Home</a></li>
            <li><a href={`${LH}/projects/`}>Projects</a></li>
            <li><a href={`${LH}/about/`}>About</a></li>
            <li><a href={`${LH}/faq/`}>FAQ</a></li>
            <li><a href={`${LH}/contact/`}>Contact</a></li>
            <li><a href={`${LH}/calculate-emi/`}>EMI Calculator</a></li>
            <li><a href={`${LH}/home-loan-eligibility-calculator/`}>Eligibility Calculator</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer__contact">
            <li><a href="tel:+919535771316"><Ic n="phone" />+91 95357 71316</a></li>
            <li><a href="mailto:info@livinghomez.com"><Ic n="mail" />info@livinghomez.com</a></li>
          </ul>
        </div>
        <div>
          <h4>Living Homez</h4>
          <address>PJR Ventures LLP,<br />#372, 2nd Floor,<br />100 Ft. Road, Indiranagar,<br />Bengaluru – 560038,<br />Karnataka, India.</address>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© 2026 Living Homez – PJR Ventures LLP. All rights reserved.</p>
          <p><a href={`${LH}/privacy-policy`}>Privacy Policy</a><a href={`${LH}/terms-conditions`}>Terms &amp; Conditions</a><span>Designed by Raei Technologies</span></p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Floating UI + overlays ---------------- */

export function Floating() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      <a href={WA_LINK} className="fab-wa" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><Ic n="whatsapp" /></a>
      <button type="button" className={`to-top${showTop ? ' is-visible' : ''}`} id="toTop" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Ic n="chevron" /></button>
      <div className="mobile-bar" aria-label="Quick actions">
        <a href="tel:+919535771316"><Ic n="phone" />Call</a>
        <a href={WA_LINK} target="_blank" rel="noopener"><Ic n="whatsapp" />WhatsApp</a>
        <ModalLink className="is-primary" intent="Mobile enquiry"><Ic n="download" />Get Brochure</ModalLink>
      </div>
    </>
  );
}

export function Modal({ open, intent, formKey, onClose }) {
  useEffect(() => {
    if (open) setTimeout(() => document.getElementById('mf-name')?.focus(), 50);
  }, [open, formKey]);
  return (
    <div className="modal" id="enquiryModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" hidden={!open}>
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel">
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close"><Ic n="close" /></button>
        <div className="modal__aside">
          <img src={`${IMG}Entry-1.webp`} alt="" loading="lazy" />
          <div className="modal__aside-txt">
            <p className="eyebrow eyebrow--light">Sattva Aaranya</p>
            <p>3 &amp; 4 BHK · Mysore Road<br />Starting ₹3.16 Cr*</p>
          </div>
        </div>
        <div className="modal__body">
          <p className="eyebrow" id="modalIntent">{intent || 'Enquire Now'}</p>
          <h2 id="modalTitle">Get exclusive details</h2>
          <p className="modal__sub">Share your details and a Living Homez advisor will be in touch shortly.</p>
          <LeadForm key={formKey} variant="modal" intent={intent} />
        </div>
      </div>
    </div>
  );
}

export function Lightbox({ state, onClose, onStep }) {
  const closeRef = useRef(null);
  const open = !!state;
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);
  const item = state ? state.items[state.index] : null;
  return (
    <div
      className={`lightbox${state && state.items.length < 2 ? ' is-single' : ''}`}
      id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" hidden={!open}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close" ref={closeRef}><Ic n="close" /></button>
      <button type="button" className="lightbox__nav lightbox__prev" onClick={() => onStep(-1)} aria-label="Previous"><Ic n="left" /></button>
      <figure className="lightbox__fig">
        <img id="lbImg" src={item?.src || undefined} alt={item?.cap || ''} />
        <figcaption id="lbCap">{item?.cap}</figcaption>
      </figure>
      <button type="button" className="lightbox__nav lightbox__next" onClick={() => onStep(1)} aria-label="Next"><Ic n="right" /></button>
    </div>
  );
}

export function Toast({ msg, visible }) {
  return <div className={`toast${visible ? ' is-visible' : ''}`} id="toast" role="status" aria-live="polite">{msg}</div>;
}
