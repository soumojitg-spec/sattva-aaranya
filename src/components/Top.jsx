import { useEffect, useRef, useState } from 'react';
import { IMG } from '../data.jsx';
import { CountUp, Ic, ModalLink, useUI } from '../ui.jsx';
import LeadForm from './LeadForm.jsx';
import VariantSwitch from '../VariantSwitch.jsx';


export function Header() {
  const [stuck, setStuck] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', navOpen);
  }, [navOpen]);

  // Modal links remove body.nav-open directly; keep state in sync
  useEffect(() => {
    const mo = new MutationObserver(() => {
      if (!document.body.classList.contains('nav-open')) setNavOpen(false);
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);

  const close = () => setNavOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__contact">
            <a href="tel:+919535771316"><Ic n="phone" />+91 95357 71316</a>
            <a href="mailto:info@livinghomez.com"><Ic n="mail" />info@livinghomez.com</a>
          </div>
          <p className="topbar__rera">RERA Karnataka: PRM/KA/RERA/1251/309/AG/260916/007852</p>
        </div>
      </div>

      <header className={`site-header${stuck ? ' is-stuck' : ''}`} id="siteHeader">
        <div className="container site-header__inner">
          <a href="#top" className="brand" aria-label="Living Homez home">
            <img src={`${IMG}lh-logo.png`} alt="Living Homez" width="190" height="62" />
          </a>
          <nav className="main-nav" id="mainNav" aria-label="Primary">
            <ul>
              <li><a href="#top" onClick={close}>Home</a></li>
              <li><a href="#overview" className="is-current" onClick={close}>Projects</a></li>
              <li><a href="#why" onClick={close}>About</a></li>
              <li><a href="#faq" onClick={close}>FAQ</a></li>
              <li><a href="#enquire" onClick={close}>Contact</a></li>
              <li className={`has-sub${subOpen ? ' is-open' : ''}`}>
                <button type="button" className="sub-toggle" aria-expanded={subOpen} onClick={() => setSubOpen((o) => !o)}>
                  Calculator <Ic n="chevron" className="ic--sm" />
                </button>
                <ul className="sub-menu">
                  <li><ModalLink intent="EMI Calculation">Calculate EMI</ModalLink></li>
                  <li><ModalLink intent="Home Loan Eligibility">Home Loan Eligibility Calculator</ModalLink></li>
                </ul>
              </li>
              <li className="menu-button"><ModalLink intent="General enquiry">Enquire Now</ModalLink></li>
              <li className="menu-switch"><VariantSwitch current={1} /></li>
            </ul>
          </nav>
          <button
            className="nav-toggle"
            id="navToggle"
            aria-label={navOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={navOpen}
            aria-controls="mainNav"
            onClick={() => setNavOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-label="Sattva Aaranya">
      <div className="hero__media">
        <img src={`${IMG}Elevation-Day.webp`} alt="Sattva Aaranya towers on Mysore Road – day elevation render" width="1400" height="788" />
      </div>
      <div className="hero__shade" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="#top">Home</a><span>/</span><a href="#overview">Projects</a><span>/</span><span aria-current="page">Sattva Aaranya</span>
          </nav>
          <div className="hero__tags">
            <span className="tag tag--gold">Newly Launched</span>
            <span className="tag">Ongoing</span>
            <span className="tag">West Bangalore</span>
          </div>
          <p className="hero__dev">Sattva Group presents</p>
          <h1 className="hero__title">Sattva <em>Aaranya</em></h1>
          <p className="hero__lead">3 &amp; 4 BHK luxury residences overlooking 600 acres of Bangalore&nbsp;University greens.</p>
          <p className="hero__loc"><Ic n="pin" />Mysore Road, next to Jnanabharathi Metro Station, Bengaluru</p>

          <ul className="hero__points">
            <li><Ic n="train" /><span><strong>1 min</strong> to Jnanabharathi Metro</span></li>
            <li><Ic n="tree" /><span><strong>Adjacent</strong> to Bangalore University</span></li>
            <li><Ic n="pool" /><span><strong>35 m</strong> infinity pool at P3 level</span></li>
          </ul>

          <div className="hero__price">
            <div>
              <span className="label">Starting price</span>
              <strong>₹3.16 Cr<sup>*</sup></strong>
              <span className="hint">onwards</span>
            </div>
            <div className="hero__price-sep" />
            <div>
              <span className="label">Possession</span>
              <strong className="sm">Jan 2031</strong>
            </div>
          </div>

          <div className="hero__ctas">
            <ModalLink className="btn btn--gold" intent="Download Brochure"><Ic n="download" />Download Brochure</ModalLink>
            <a href="#plans" className="btn btn--ghost-light">View Floor Plans<Ic n="arrow" /></a>
          </div>
        </div>

        <aside className="hero__form card-form" id="enquire" aria-labelledby="heroFormTitle">
          <div className="card-form__head">
            <p className="eyebrow">Priority Access</p>
            <h2 id="heroFormTitle">Get the Price &amp; Brochure</h2>
            <p>Unit-wise cost sheet, floor plans and site-visit slots — shared by a Living Homez advisor.</p>
          </div>
          <LeadForm variant="hero" />
        </aside>
      </div>
    </section>
  );
}

export function KeyFacts() {
  const { toast } = useUI();
  const rera = useRef(null);
  const copy = () => {
    const text = rera.current.textContent.trim();
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('RERA number copied'));
  };
  return (
    <section className="facts" aria-label="Key project facts">
      <div className="container">
        <dl className="facts__grid reveal">
          <div className="fact"><Ic n="building" /><dt>Developer</dt><dd>Sattva Group</dd></div>
          <div className="fact"><Ic n="pin" /><dt>Location</dt><dd>Mysore Road, Bengaluru</dd></div>
          <div className="fact"><Ic n="home" /><dt>Configurations</dt><dd>3 &amp; 4 BHK</dd></div>
          <div className="fact"><Ic n="layers" /><dt>Total Units</dt><dd>418</dd></div>
          <div className="fact"><Ic n="calendar" /><dt>Possession</dt><dd>January 2031</dd></div>
          <div className="fact fact--rera">
            <Ic n="shield" /><dt>RERA No.</dt>
            <dd>
              <span id="reraNo" ref={rera}>PRM/KA/RERA/1251/310/PR/241225/008358</span>
              <button type="button" className="copy-btn" onClick={copy} aria-label="Copy RERA number"><Ic n="copy" className="ic--sm" /></button>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

const SUBNAV = [
  ['overview', 'Overview'], ['plans', 'Floor Plans'], ['masterplan', 'Master Plan'], ['amenities', 'Amenities'],
  ['location', 'Location'], ['price', 'Price'], ['gallery', 'Gallery'], ['faq', 'FAQ'],
];

export function SubNav() {
  const [active, setActive] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    const targets = SUBNAV.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        setActive(e.target.id);
        const a = listRef.current?.querySelector(`a[href="#${e.target.id}"]`);
        if (a && window.innerWidth < 1024) listRef.current.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="subnav" id="subnav" aria-label="Project sections">
      <div className="container subnav__inner">
        <ul ref={listRef}>
          {SUBNAV.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={active === id ? 'is-active' : undefined}>{label}</a></li>
          ))}
        </ul>
        <ModalLink className="btn btn--gold btn--sm" intent="Request Callback">Request Callback</ModalLink>
      </div>
    </nav>
  );
}

const HIGHLIGHTS = [
  ['01', 'tree', 'Unspoilt green views', 'Overlooks the protected Bangalore University campus, so the views across it should stay open for generations.'],
  ['02', 'train', 'Metro at your gate', 'Jnanabharathi Metro Station is just 0.05 km away — about a minute on foot.'],
  ['03', 'pool', 'An infinity of leisure', 'A 35-metre infinity pool at P3 level framing skyline and sunset views, plus family and children’s pools.'],
  ['04', 'compass', 'Light & ventilation first', 'Three towers with residences planned for natural light, cross-ventilation and panoramic views.'],
];

export function Overview() {
  return (
    <section className="section overview" id="overview">
      <div className="container overview__grid">
        <div className="overview__text reveal">
          <p className="eyebrow">About the Project</p>
          <h2 className="h2">Where the city meets <em>the forest</em></h2>
          <p className="lede"><span className="dropcap">S</span>attva Aaranya is a newly launched, premium nature-inspired residential project by the Sattva Group in Kenchenhalli, near Rajarajeshwari Nagar on Mysore Main Road. It sits directly beside the <strong>600-acre Bangalore University forest reserve</strong>.</p>
          <p>True to its name — <em>Aaranya</em> means “forest” — the enclave is about a calm, green lifestyle paired with high-end urban luxury. Designed by eminent architects, its stone, glass and wood are meant to sit with the landscape rather than dominate it.</p>
          <p>With Jnanabharathi Metro Station a minute away and the Bengaluru–Mysore Expressway close by, residents get the reach of the city with the stillness of protected greenery outside every window.</p>
          <div className="overview__sign">
            <img src={`${IMG}aranya-signage.jpg`} alt="Sattva Aaranya signage at the project site" loading="lazy" width="1000" height="708" />
            <div>
              <strong>Site office open</strong>
              <span>Marketing office &amp; guard house are ready at the site. Visits can be arranged on your schedule.</span>
            </div>
          </div>
        </div>
        <div className="overview__collage reveal">
          <figure className="col-a"><img src={`${IMG}Tree-deck.webp`} alt="Tree deck amid landscaped greens" loading="lazy" width="1440" height="810" /></figure>
          <figure className="col-b"><img src={`${IMG}Living-Dining_renders.webp`} alt="Living and dining interior render" loading="lazy" width="1080" height="720" /></figure>
          <div className="col-badge">
            <span className="num">600</span>
            <span className="txt">acres of protected<br />university greens next door</span>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="highlights reveal-stagger">
          {HIGHLIGHTS.map(([num, icon, title, text]) => (
            <article className="hl" key={num}>
              <span className="hl__num">{num}</span>
              <Ic n={icon} className="ic--lg" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Essence() {
  return (
    <section className="essence" aria-label="Design philosophy">
      <div className="essence__media"><img src={`${IMG}Elevation-Night_Cam.webp`} alt="Sattva Aaranya night elevation" loading="lazy" width="1000" height="1000" /></div>
      <div className="container essence__inner">
        <blockquote className="reveal">
          <Ic n="quote" className="ic--quote" />
          <p>The design philosophy ensures that architecture does not seek to dominate, but to belong.</p>
          <cite>— Sattva Group on Aaranya</cite>
        </blockquote>
        <ul className="essence__stats reveal-stagger">
          <li><CountUp as="strong" to={3} /><span>Residential towers</span></li>
          <li><CountUp as="strong" to={418} /><span>Exclusive residences</span></li>
          <li><CountUp as="strong" to={47} /><span>Landscape &amp; leisure features</span></li>
          <li><CountUp as="strong" to={15} /><span>Signature amenity zones</span></li>
        </ul>
      </div>
    </section>
  );
}
