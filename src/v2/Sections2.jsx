import { useEffect, useRef, useState } from 'react';
import { AMENITIES, FAQS, GALLERY, IMG, LOCATION_TABS, MASTER_LEGEND, PLANS, PLAN_FILTERS, SPECS, STEPS, TESTIMONIALS_V2, WHY, fmt, wa } from '../data.jsx';
import VariantSwitch from '../VariantSwitch.jsx';
import { Form2, useUI2 } from './Form2.jsx';

const TEL = '+919535771316';
const PHONE = '+91 95357 71316';
const WA_TEXT = "Hi, I'm interested in Sattva Aaranya.";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
);

/* ------------------------------------------------------------------ header */
const NAV = [['residences', 'Residences'], ['amenities', 'Amenities'], ['location', 'Location'], ['pricing', 'Pricing'], ['gallery', 'Gallery'], ['faq', 'FAQ']];

export function Header2() {
  const { openEnquiry } = useUI2();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { document.body.classList.toggle('lx-lock', open); }, [open]);

  const close = () => setOpen(false);
  return (
    <header className={`lx-header${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
      <div className="lx-wrap lx-header__in">
        <a href="#top" className="lx-logo" onClick={close} aria-label="Living Homez, back to top">
          <img className="lx-logo__light" src={`${IMG}lh-logo-light.png`} alt="Living Homez" width="190" height="62" />
          <img className="lx-logo__dark" src={`${IMG}lh-logo.png`} alt="" width="190" height="62" />
        </a>

        <nav className="lx-nav" aria-label="Page sections">
          <ul>
            {NAV.map(([id, label]) => <li key={id}><a href={`#${id}`} onClick={close}>{label}</a></li>)}
          </ul>
          <div className="lx-nav__mobile">
            <a href={`tel:${TEL}`}>{PHONE}</a>
            <a href="mailto:info@livinghomez.com">info@livinghomez.com</a>
          </div>
        </nav>

        <div className="lx-header__actions">
          <a className="lx-header__tel" href={`tel:${TEL}`}>{PHONE}</a>
          <button type="button" className="lx-btn lx-btn--line lx-btn--sm" onClick={() => { close(); openEnquiry('General enquiry'); }}>Enquire</button>
          <VariantSwitch current={2} />
          <button type="button" className="lx-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------- hero */
export function Hero2() {
  const { openEnquiry } = useUI2();
  return (
    <section className="lx-hero" id="top">
      <div className="lx-hero__media"><img src={`${IMG}Elevation-Day.webp`} alt="Sattva Aaranya towers on Mysore Road, artist's impression" fetchPriority="high" /></div>
      <div className="lx-wrap lx-hero__in">
        <p className="lx-hero__by">Sattva Group · Mysore Road, Bengaluru</p>
        <h1 className="lx-hero__title"><span>Sattva</span> Aaranya</h1>
        <div className="lx-hero__foot">
          <p className="lx-hero__lead">Three and four bedroom residences beside the 600-acre Bangalore University forest, a minute’s walk from Jnanabharathi Metro.</p>
          <div className="lx-hero__cta">
            <button type="button" className="lx-btn lx-btn--gold" onClick={() => openEnquiry('Brochure')}>Receive the brochure</button>
            <a className="lx-link lx-link--light" href="#residences">View residences <Arrow /></a>
          </div>
        </div>
      </div>
      <dl className="lx-hero__facts">
        <div className="lx-wrap lx-hero__facts-in">
          <div><dt>Starting price</dt><dd>₹3.16 Cr<sup>*</sup></dd></div>
          <div><dt>Residences</dt><dd>3 &amp; 4 BHK</dd></div>
          <div><dt>Homes</dt><dd>418</dd></div>
          <div><dt>Possession</dt><dd>Jan 2031</dd></div>
        </div>
      </dl>
    </section>
  );
}

/* ----------------------------------------------------------- introduction */
export function Intro2() {
  const { openEnquiry } = useUI2();
  const [copied, setCopied] = useState(false);
  const rera = 'PRM/KA/RERA/1251/310/PR/241225/008358';
  const copy = () => {
    navigator.clipboard?.writeText(rera).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); });
  };
  return (
    <section className="lx-sec lx-intro" id="overview">
      <div className="lx-wrap">
        <div className="lx-intro__top lx-reveal">
          <p className="lx-kicker">The project</p>
          <p className="lx-statement">A residential address beside six hundred acres of protected forest, with the metro at its gate.</p>
        </div>

        <div className="lx-intro__grid">
          <figure className="lx-intro__img lx-reveal">
            <img src={`${IMG}Tree-deck.webp`} alt="Tree deck among the landscaped gardens" loading="lazy" width="1440" height="810" />
            <figcaption>Tree deck. Artist’s impression.</figcaption>
          </figure>
          <div className="lx-intro__text lx-reveal">
            <p className="lx-lead">Sattva Aaranya is a new launch by the Sattva Group in Kenchenhalli, near Rajarajeshwari Nagar on Mysore Main Road. Its name means “forest”, and it sits directly beside the Bangalore University reserve.</p>
            <p>Stone, glass and wood are used so the three towers sit with the landscape rather than over it. Homes are planned for natural light, cross-ventilation and long views across the campus.</p>
            <p>Jnanabharathi Metro Station is 0.05 km away and the Bengaluru–Mysore Expressway is close by. The marketing office and guard house are open at the site.</p>
            <button type="button" className="lx-link" onClick={() => openEnquiry('Site visit')}>Arrange a site visit <Arrow /></button>
          </div>
        </div>

        <dl className="lx-glance lx-reveal">
          <div><dt>Developer</dt><dd>Sattva Group</dd></div>
          <div><dt>Location</dt><dd>Kenchenhalli, Mysore Road</dd></div>
          <div><dt>Configurations</dt><dd>3 &amp; 4 BHK</dd></div>
          <div><dt>Towers</dt><dd>Three, A to C</dd></div>
          <div><dt>Homes</dt><dd>418</dd></div>
          <div><dt>Possession</dt><dd>January 2031</dd></div>
          <div className="lx-glance__rera">
            <dt>RERA</dt>
            <dd>{rera}<button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function Quote2() {
  return (
    <section className="lx-quote">
      <div className="lx-quote__media"><img src={`${IMG}Elevation-Night_Cam.webp`} alt="" loading="lazy" /></div>
      <div className="lx-wrap lx-quote__in lx-reveal">
        <blockquote>
          <p>“The design philosophy ensures that architecture does not seek to dominate, but to belong.”</p>
          <cite>Sattva Group, on Aaranya</cite>
        </blockquote>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- residences */
export function Residences2() {
  const { openEnquiry, openLightbox } = useUI2();
  const [filter, setFilter] = useState('all');
  const [id, setId] = useState(PLANS[0].id);
  const list = PLANS.filter((p) => filter === 'all' || p.group === filter);
  const plan = PLANS.find((p) => p.id === id);

  const pick = (g) => {
    setFilter(g);
    if (g !== 'all' && plan.group !== g) setId(PLANS.find((p) => p.group === g).id);
  };
  const enlarge = () => openLightbox(list.map((p) => ({ src: IMG + p.img, cap: `Type ${p.id} · ${p.cfg}` })), Math.max(0, list.indexOf(plan)));

  return (
    <section className="lx-sec lx-res" id="residences">
      <div className="lx-wrap">
        <div className="lx-head lx-head--split lx-reveal">
          <div>
            <p className="lx-kicker">Residences</p>
            <h2 className="lx-h2">Nine plans, from 2,054 to 2,944 sq ft</h2>
          </div>
          <div className="lx-tabs" role="tablist" aria-label="Configuration">
            {PLAN_FILTERS.map(([k, label]) => (
              <button key={k} type="button" role="tab" aria-selected={filter === k} className={filter === k ? 'is-on' : undefined} onClick={() => pick(k)}>{label}</button>
            ))}
          </div>
        </div>

        <div className="lx-res__grid lx-reveal">
          <ul className="lx-res__list">
            {list.map((p) => (
              <li key={p.id}>
                <button type="button" className={p.id === id ? 'is-on' : undefined} onClick={() => setId(p.id)}>
                  <span className="lx-res__type">Type {p.id}</span>
                  <span className="lx-res__cfg">{p.cfg}</span>
                  <span className="lx-res__sba">{p.sba ? `${fmt(p.sba)} sq ft` : 'On request'}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="lx-res__stage">
            <button type="button" className="lx-res__img" onClick={enlarge} aria-label={`Enlarge floor plan, type ${plan.id}`}>
              <img key={plan.id} src={IMG + plan.img} alt={`Floor plan, type ${plan.id}, ${plan.cfg}`} width="2480" height="1754" />
              <span>Enlarge</span>
            </button>
            <dl className="lx-res__areas">
              <div><dt>Super built-up</dt><dd>{plan.sba ? `${fmt(plan.sba)} sq ft` : 'On request'}</dd></div>
              <div><dt>Carpet</dt><dd>{plan.carpet ? `${fmt(plan.carpet)} sq ft` : '—'}</dd></div>
              <div><dt>Balcony</dt><dd>{plan.balcony ? `${fmt(plan.balcony)} sq ft` : '—'}</dd></div>
              <div><dt>Terrace</dt><dd>{plan.terrace ? `${fmt(plan.terrace)} sq ft` : '—'}</dd></div>
            </dl>
            <div className="lx-res__actions">
              <button type="button" className="lx-btn lx-btn--gold" onClick={() => openEnquiry(`Residence: Type ${plan.id}`)}>Ask about Type {plan.id}</button>
              <button type="button" className="lx-link lx-link--light" onClick={() => openEnquiry('Floor plans')}>Receive all floor plans <Arrow /></button>
            </div>
          </div>
        </div>
        <p className="lx-note lx-note--light">Areas as printed on the developer’s published plans. Type C areas are being confirmed with the developer. Final areas as per the agreement for sale.</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ master plan */
export function MasterPlan2() {
  const { openLightbox } = useUI2();
  return (
    <section className="lx-sec lx-mp" id="master-plan">
      <div className="lx-wrap">
        <div className="lx-head lx-head--split lx-reveal">
          <div>
            <p className="lx-kicker">Master plan</p>
            <h2 className="lx-h2">Three towers around a landscaped podium</h2>
          </div>
          <p className="lx-head__aside">Pools, lawns and courts sit between Towers A, B and C, with the Mysore Road frontage facing the university. The developer’s plan lists 47 features.</p>
        </div>
        <button type="button" className="lx-mp__img lx-reveal" onClick={() => openLightbox([{ src: `${IMG}Master-Plan-1.webp`, cap: 'Master plan' }], 0)}>
          <img src={`${IMG}Master-Plan-1.webp`} alt="Sattva Aaranya master plan" loading="lazy" width="1920" height="1080" />
          <span>Enlarge</span>
        </button>
        <div className="lx-mp__key lx-reveal">
          {MASTER_LEGEND.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ol>{g.items.map(([n, label]) => <li key={n}><b>{String(n).padStart(2, '0')}</b>{label}</li>)}</ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- amenities */
export function Amenities2() {
  const { openLightbox } = useUI2();
  const track = useRef(null);
  const [progress, setProgress] = useState(0);
  const slides = AMENITIES.map(([name, img]) => ({ src: IMG + img, cap: name }));

  const onScroll = () => {
    const el = track.current;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };
  const step = (d) => {
    const el = track.current;
    const card = el.querySelector('li');
    el.scrollBy({ left: d * (card ? card.offsetWidth + 24 : 400), behavior: 'smooth' });
  };

  return (
    <section className="lx-sec lx-amen" id="amenities">
      <div className="lx-wrap">
        <div className="lx-amen__feature lx-reveal">
          <div className="lx-amen__feature-img"><img src={`${IMG}aranya-pool.jpg`} alt="Infinity pool at podium level" loading="lazy" width="1024" height="566" /></div>
          <div className="lx-amen__feature-text">
            <p className="lx-kicker">Amenities</p>
            <h2 className="lx-h2">A 35-metre infinity pool on podium level P3</h2>
            <p>The lap pool frames skyline and sunset views. Beside it are a family pool, a children’s pool, a pool lounge and a party lawn.</p>
          </div>
        </div>

        <div className="lx-amen__bar lx-reveal">
          <p>Fifteen amenity spaces across the podium</p>
          <div className="lx-arrows">
            <button type="button" onClick={() => step(-1)} aria-label="Previous amenities"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M20 12H4M10 6l-6 6 6 6" /></svg></button>
            <button type="button" onClick={() => step(1)} aria-label="Next amenities"><Arrow /></button>
          </div>
        </div>
      </div>

      <ul className="lx-amen__track" ref={track} onScroll={onScroll}>
        {AMENITIES.map(([name, img], i) => (
          <li key={name}>
            <button type="button" onClick={() => openLightbox(slides, i)}>
              <img src={IMG + img} alt="" loading="lazy" width="1155" height="650" />
            </button>
            <p><span>{String(i + 1).padStart(2, '0')}</span>{name}</p>
          </li>
        ))}
      </ul>
      <div className="lx-wrap">
        <div className="lx-amen__progress"><span style={{ transform: `scaleX(${0.12 + progress * 0.88})` }} /></div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- location */
export function Location2() {
  const [tab, setTab] = useState(LOCATION_TABS[0].key);
  const current = LOCATION_TABS.find((t) => t.key === tab);
  return (
    <section className="lx-sec lx-loc" id="location">
      <div className="lx-wrap">
        <div className="lx-head lx-head--split lx-reveal">
          <div>
            <p className="lx-kicker">Location</p>
            <h2 className="lx-h2">Kenchenhalli, on Mysore Road</h2>
          </div>
          <p className="lx-head__aside">Near Rajarajeshwari Nagar, with the metro at the gate and the 10-lane Bengaluru–Mysore Expressway close by. Distances and times as listed by Living Homez.</p>
        </div>

        <div className="lx-loc__grid lx-reveal">
          <div>
            <div className="lx-tabs lx-tabs--dark" role="tablist" aria-label="Nearby">
              {LOCATION_TABS.map((t) => (
                <button key={t.key} type="button" role="tab" aria-selected={tab === t.key} className={tab === t.key ? 'is-on' : undefined} onClick={() => setTab(t.key)}>{t.label}</button>
              ))}
            </div>
            <table className="lx-loc__table">
              <thead><tr><th>Place</th><th>Distance</th><th>Time</th></tr></thead>
              <tbody>
                {current.items.map(([name, dist, time]) => (
                  <tr key={name}><td>{name}</td><td>{dist}</td><td>{time}</td></tr>
                ))}
              </tbody>
            </table>
            <a className="lx-link" href="https://www.google.com/maps/search/?api=1&query=Jnanabharathi+Metro+Station+Mysore+Road+Bengaluru" target="_blank" rel="noopener">Open in Google Maps <Arrow /></a>
          </div>
          <div className="lx-loc__map">
            <div className="lx-loc__map-fallback"><strong>Kenchenhalli, Mysore Road</strong>Next to Jnanabharathi Metro Station</div>
            <iframe title="Map of Jnanabharathi Metro Station, Mysore Road" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Jnanabharathi%20Metro%20Station%2C%20Mysore%20Road%2C%20Bengaluru&z=15&output=embed" />
          </div>
        </div>
      </div>
      <figure className="lx-loc__aerial lx-reveal">
        <img src={`${IMG}location-highlights-2-e1768894550257.webp`} alt="Aerial view of the towers beside the Bangalore University campus" loading="lazy" width="1707" height="850" />
        <figcaption>
          <div className="lx-wrap lx-loc__aerial-in">
            <p className="lx-loc__aerial-title">Three towers at the edge of the Bangalore University forest</p>
            <p className="lx-loc__aerial-note">Aerial view · Artist’s impression</p>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}

/* ---------------------------------------------------------- specifications */
export function Specs2() {
  const { openEnquiry } = useUI2();
  return (
    <section className="lx-sec lx-specs" id="specifications">
      <div className="lx-wrap lx-specs__grid">
        <div className="lx-reveal">
          <p className="lx-kicker">Specifications</p>
          <h2 className="lx-h2">Stone, glass and wood</h2>
          <p className="lx-specs__text">The developer shares the detailed specification schedule on request. We will send you the current sheet.</p>
          <button type="button" className="lx-btn lx-btn--dark" onClick={() => openEnquiry('Specification sheet')}>Request the specification sheet</button>
        </div>
        <ul className="lx-specs__list lx-reveal">
          {SPECS.map(([, title, sub]) => (
            <li key={title}><span className="lx-specs__title">{title}</span><span className="lx-specs__sub">{sub}</span><span className="lx-specs__state">On request</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- pricing */
const PRICE_ROWS = [
  { cfg: '3 BHK', types: 'A1, A1_T, A2, A2_T, RC', sba: '2,054 – 2,118 sq ft' },
  { cfg: '3 BHK + Staff', types: 'B1, B2', sba: '2,519 – 2,529 sq ft' },
  { cfg: '4 BHK + Staff', types: 'C, C_T', sba: 'From 2,944 sq ft' },
];

export function Pricing2() {
  const { openEnquiry } = useUI2();
  return (
    <section className="lx-sec lx-price" id="pricing">
      <div className="lx-wrap">
        <div className="lx-price__head lx-reveal">
          <div>
            <p className="lx-kicker">Pricing</p>
            <p className="lx-price__from"><span>From</span> ₹3.16 Cr<sup>*</sup></p>
          </div>
          <p className="lx-head__aside">Each unit is priced by type, tower, floor and facing. We share exact figures with the developer’s current cost sheet.</p>
        </div>
        <div className="lx-price__table lx-reveal" role="table" aria-label="Price list">
          <div className="lx-price__row lx-price__row--head" role="row">
            <span role="columnheader">Residence</span><span role="columnheader">Unit types</span><span role="columnheader">Super built-up</span><span role="columnheader">Price</span><span role="columnheader" className="lx-sr">Action</span>
          </div>
          {PRICE_ROWS.map((r) => (
            <div className="lx-price__row" role="row" key={r.cfg}>
              <span role="cell" className="lx-price__cfg">{r.cfg}</span>
              <span role="cell" data-l="Unit types">{r.types}</span>
              <span role="cell" data-l="Super built-up">{r.sba}</span>
              <span role="cell" data-l="Price">On request</span>
              <span role="cell"><button type="button" className="lx-link" onClick={() => openEnquiry(`Price: ${r.cfg}`)}>Request price <Arrow /></button></span>
            </div>
          ))}
        </div>
        <div className="lx-price__sheet lx-reveal">
          <p>The full cost sheet covers base price, floor rise, car parking, statutory charges and the payment plan.</p>
          <button type="button" className="lx-btn lx-btn--dark" onClick={() => openEnquiry('Cost sheet')}>Request the cost sheet</button>
        </div>
        <p className="lx-note">*Starting price as listed by Living Homez. Prices are subject to change; the final price, taxes and charges are as per the developer’s cost sheet.</p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- gallery */
const GAL_TABS = [['all', 'All'], ['ext', 'Exteriors'], ['int', 'Interiors'], ['site', 'Construction']];

export function Gallery2() {
  const { openLightbox } = useUI2();
  const [cat, setCat] = useState('all');
  const list = GALLERY.filter((g) => cat === 'all' || g.cat === cat);
  return (
    <section className="lx-sec lx-gal" id="gallery">
      <div className="lx-wrap">
        <div className="lx-head lx-head--split lx-reveal">
          <div>
            <p className="lx-kicker">Gallery</p>
            <h2 className="lx-h2">Renders and site progress</h2>
          </div>
          <div className="lx-tabs lx-tabs--dark" role="tablist" aria-label="Gallery">
            {GAL_TABS.map(([k, label]) => (
              <button key={k} type="button" role="tab" aria-selected={cat === k} className={cat === k ? 'is-on' : undefined} onClick={() => setCat(k)}>{label}</button>
            ))}
          </div>
        </div>
        <ul className="lx-gal__grid">
          {list.map((g, i) => (
            <li key={g.img}>
              <button type="button" onClick={() => openLightbox(list.map((x) => ({ src: IMG + x.img, cap: x.cap })), i)}>
                <img src={IMG + g.img} alt={g.alt} loading="lazy" width={g.w} height={g.h} />
              </button>
              <p>{g.cap}</p>
            </li>
          ))}
        </ul>
        <p className="lx-note">Renders are artist’s impressions by the developer. Construction photographs are from the developer’s October 2026 update.</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- why living homez */
export function Why2() {
  return (
    <section className="lx-sec lx-why" id="why">
      <div className="lx-wrap">
        <div className="lx-why__top lx-reveal">
          <div>
            <p className="lx-kicker">Living Homez</p>
            <h2 className="lx-h2">Buy with an advisor who stays until handover</h2>
            <p>Living Homez, a venture of PJR Ventures LLP, helps families and investors in Bengaluru choose and buy homes, with local knowledge and plain advice.</p>
          </div>
          <dl className="lx-why__stats">
            <div><dt>Families helped</dt><dd>500+</dd></div>
            <div><dt>Years</dt><dd>12</dd></div>
            <div><dt>Client rating</dt><dd>4.9</dd></div>
          </dl>
        </div>
        <ol className="lx-why__list lx-reveal">
          {WHY.map(([, title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
        <div className="lx-steps lx-reveal">
          <h3>Buying at Aaranya with us</h3>
          <ol>
            {STEPS.map(([n, title, text]) => <li key={n}><span>{n}</span><h4>{title}</h4><p>{text}</p></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- reviews */
export function Reviews2() {
  if (TESTIMONIALS_V2.length) {
    return (
      <section className="lx-sec lx-reviews" id="reviews">
        <div className="lx-wrap">
          <p className="lx-kicker">Client reviews</p>
          <ul className="lx-reviews__list">
            {TESTIMONIALS_V2.map((t) => (
              <li key={t.name}><blockquote>“{t.text}”</blockquote><p><strong>{t.name}</strong>{t.meta && ` · ${t.meta}`}</p></li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
  return (
    <section className="lx-reviews-empty" id="reviews">
      <div className="lx-wrap lx-reviews-empty__in lx-reveal">
        <p className="lx-reviews-empty__score">4.9<span> / 5</span></p>
        <div>
          <p className="lx-kicker">Client reviews</p>
          <p>Living Homez clients rate their experience 4.9 out of 5. Reviews from Aaranya buyers will be published here once verified.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- enquire */
export function Enquire2() {
  const [mode, setMode] = useState('enquiry');
  return (
    <section className="lx-enq" id="enquire">
      <div className="lx-enq__media">
        <img src={`${IMG}Entry-1.webp`} alt="" loading="lazy" />
        <div className="lx-enq__media-in">
          <p className="lx-kicker lx-kicker--light">Visit Aaranya</p>
          <p className="lx-enq__statement">The site office is open. See the forest edge for yourself.</p>
          <ul className="lx-enq__contact">
            <li><span>Call</span><a href={`tel:${TEL}`}>{PHONE}</a></li>
            <li><span>Email</span><a href="mailto:info@livinghomez.com">info@livinghomez.com</a></li>
            <li><span>WhatsApp</span><a href={wa(WA_TEXT)} target="_blank" rel="noopener">Message us</a></li>
          </ul>
        </div>
      </div>
      <div className="lx-enq__form">
        <div className="lx-enq__form-in">
          <div className="lx-tabs lx-tabs--dark" role="tablist" aria-label="Request type">
            <button type="button" role="tab" aria-selected={mode === 'enquiry'} className={mode === 'enquiry' ? 'is-on' : undefined} onClick={() => setMode('enquiry')}>Request details</button>
            <button type="button" role="tab" aria-selected={mode === 'visit'} className={mode === 'visit' ? 'is-on' : undefined} onClick={() => setMode('visit')}>Book a site visit</button>
          </div>
          <h2 className="lx-h2">{mode === 'visit' ? 'Choose a day to visit' : 'Price list, brochure and floor plans'}</h2>
          <p className="lx-enq__sub">{mode === 'visit' ? 'An advisor will confirm your slot on WhatsApp and meet you at the site office.' : 'An advisor will send the current cost sheet and answer your questions.'}</p>
          <Form2 key={mode} mode={mode} intent={mode === 'visit' ? 'Site visit' : 'Details'} source="Enquiry section" />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- faq */
export function Faq2() {
  const [open, setOpen] = useState(0);
  return (
    <section className="lx-sec lx-faq" id="faq">
      <div className="lx-wrap lx-faq__grid">
        <div className="lx-reveal">
          <p className="lx-kicker">Questions</p>
          <h2 className="lx-h2">What buyers ask us</h2>
        </div>
        <div className="lx-acc lx-reveal">
          {FAQS.map(([q, a], i) => (
            <div key={q} className={`lx-acc__item${open === i ? ' is-open' : ''}`}>
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`lx-faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{q}</span><i aria-hidden="true" />
                </button>
              </h3>
              <div className="lx-acc__body" id={`lx-faq-${i}`} hidden={open !== i}><p>{a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- footer */
export function Footer2() {
  const { openEnquiry } = useUI2();
  return (
    <footer className="lx-footer">
      <div className="lx-wrap">
        <div className="lx-footer__cta">
          <p>Sattva Aaranya</p>
          <button type="button" className="lx-btn lx-btn--gold" onClick={() => openEnquiry('Call back')}>Request a call back</button>
        </div>
        <div className="lx-footer__grid">
          <div className="lx-footer__brand">
            <img src={`${IMG}lh-logo-light.png`} alt="Living Homez" width="170" height="55" loading="lazy" />
            <p>A venture of PJR Ventures LLP. Homes, plots, villas and commercial spaces in Bengaluru.</p>
          </div>
          <div>
            <h4>On this page</h4>
            <ul>
              <li><a href="#overview">The project</a></li>
              <li><a href="#residences">Residences</a></li>
              <li><a href="#amenities">Amenities</a></li>
              <li><a href="#location">Location</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#faq">Questions</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`tel:${TEL}`}>{PHONE}</a></li>
              <li><a href="mailto:info@livinghomez.com">info@livinghomez.com</a></li>
              <li><a href={wa(WA_TEXT)} target="_blank" rel="noopener">WhatsApp</a></li>
            </ul>
          </div>
          <div>
            <h4>Office</h4>
            <address>PJR Ventures LLP<br />#372, 2nd Floor, 100 Ft. Road<br />Indiranagar, Bengaluru 560038</address>
          </div>
        </div>
        <p className="lx-footer__disclaimer" id="disclaimer">
          Living Homez (PJR Ventures LLP) is a RERA-registered real estate agent, PRM/KA/RERA/1251/309/AG/260916/007852, and not the developer of this project. Project RERA: PRM/KA/RERA/1251/310/PR/241225/008358. Information, images, floor plans and amenities are taken from the developer’s published material and are indicative; renders are artist’s impressions. Prices, areas, specifications and timelines may change. Please verify all details with the developer and Karnataka RERA before purchase.
        </p>
        <div className="lx-footer__bottom">
          <p>© 2026 Living Homez, PJR Ventures LLP</p>
          <p><a href="#disclaimer">Privacy policy</a><a href="#disclaimer">Terms</a></p>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------------------------------------- floating + box */
export function Floating2() {
  const { openEnquiry } = useUI2();
  return (
    <>
      <a className="lx-wa" href={wa(WA_TEXT)} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" /></svg>
      </a>
      <div className="lx-mbar">
        <a href={`tel:${TEL}`}>Call</a>
        <a href={wa(WA_TEXT)} target="_blank" rel="noopener">WhatsApp</a>
        <button type="button" onClick={() => openEnquiry('Brochure')}>Enquire</button>
      </div>
    </>
  );
}

export function Lightbox2({ state, onClose, onStep }) {
  if (!state) return null;
  const item = state.items[state.index];
  const many = state.items.length > 1;
  return (
    <div className="lx-lb" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button type="button" className="lx-lb__x" onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
      </button>
      <figure>
        <img src={item.src} alt={item.cap} />
        <figcaption><span>{item.cap}</span>{many && <span>{String(state.index + 1).padStart(2, '0')} / {String(state.items.length).padStart(2, '0')}</span>}</figcaption>
      </figure>
      {many && (
        <div className="lx-lb__nav">
          <button type="button" onClick={() => onStep(-1)} aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M20 12H4M10 6l-6 6 6 6" /></svg></button>
          <button type="button" onClick={() => onStep(1)} aria-label="Next"><Arrow /></button>
        </div>
      )}
    </div>
  );
}
