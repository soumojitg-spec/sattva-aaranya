import { useEffect, useRef, useState } from 'react';
import { AMENITIES, IMG, LOCATION_TABS, MASTER_LEGEND, PLANS, PLAN_FILTERS, PRICES, SPECS, fmt } from '../data.jsx';
import { Ic, ModalLink, useUI } from '../ui.jsx';

export function Plans() {
  const { openLightbox } = useUI();
  const [filter, setFilter] = useState('all');
  const [currentId, setCurrentId] = useState(PLANS[0].id);
  const [imgSrc, setImgSrc] = useState(IMG + PLANS[0].img);
  const [loading, setLoading] = useState(false);
  const viewerRef = useRef(null);
  const current = PLANS.find((p) => p.id === currentId);
  const visible = PLANS.filter((p) => filter === 'all' || p.group === filter);

  // Preload the plan image before swapping, as in the original
  useEffect(() => {
    const src = IMG + current.img;
    if (src === imgSrc) return;
    setLoading(true);
    const pre = new Image();
    pre.onload = () => { setImgSrc(src); setLoading(false); };
    pre.src = src;
  }, [current, imgSrc]);

  const applyFilter = (g) => {
    setFilter(g);
    if (g !== 'all' && current.group !== g) {
      const first = PLANS.find((p) => p.group === g);
      if (first) setCurrentId(first.id);
    }
  };

  const jumpTo = (id) => {
    applyFilter('all');
    setCurrentId(id);
    viewerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openPlan = () => {
    openLightbox(visible.map((p) => ({ src: IMG + p.img, cap: `Type ${p.id} · ${p.cfg}` })), visible.indexOf(current));
  };

  const area = (label, v) => (
    <div>
      <dt>{label}</dt>
      <dd>{v ? <>{fmt(v)} <small>sq ft</small></> : <small>{label === 'Super built-up' ? 'On request' : '—'}</small>}</dd>
    </div>
  );
  const muted = (v, empty = '—') => (v ? fmt(v) : <span className="muted">{empty}</span>);

  return (
    <section className="section plans" id="plans">
      <div className="container">
        <header className="sec-head reveal">
          <div>
            <p className="eyebrow">Configuration &amp; Floor Plans</p>
            <h2 className="h2">Generously planned <em>3 &amp; 4 BHK</em> homes</h2>
          </div>
          <p className="sec-head__aside">Nine published unit types, from 2,054 sq ft to 2,944 sq ft super built-up area. Choose a type to see its plan.</p>
        </header>

        <div className="plan-tabs reveal" role="tablist" aria-label="Filter by configuration">
          {PLAN_FILTERS.map(([key, label]) => (
            <button key={key} role="tab" className={`chip${filter === key ? ' is-active' : ''}`} aria-selected={filter === key} onClick={() => applyFilter(key)}>{label}</button>
          ))}
        </div>

        <div className="plan-viewer reveal" ref={viewerRef}>
          <ul className="plan-list" id="planList" aria-label="Unit types">
            {PLANS.map((p) => (
              <li key={p.id} hidden={!(filter === 'all' || p.group === filter)}>
                <button type="button" className={`plan-item${p.id === currentId ? ' is-active' : ''}`} onClick={() => setCurrentId(p.id)}>
                  <span><span className="plan-item__type">Type {p.id}</span><span className="plan-item__cfg">{p.cfg}</span></span>
                  <span className="plan-item__sba">{p.sba ? `${fmt(p.sba)} sq ft` : 'On request'}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="plan-stage">
            <div className="plan-stage__top">
              <div>
                <p className="plan-stage__cfg" id="planCfg">{current.cfg}</p>
                <h3 className="plan-stage__name" id="planName">Type {current.id}</h3>
              </div>
              <button type="button" className="btn btn--outline btn--sm" id="planZoom" onClick={openPlan}><Ic n="expand" />Full screen</button>
            </div>
            <button type="button" className="plan-stage__img" id="planImgBtn" onClick={openPlan} aria-label="Open floor plan full screen">
              <img id="planImg" src={imgSrc} className={loading ? 'is-loading' : undefined} alt={`Floor plan – Type ${current.id}, ${current.cfg}`} width="2480" height="1754" />
            </button>
            <dl className="plan-stage__areas" id="planAreas">
              {area('Super built-up', current.sba)}{area('Carpet', current.carpet)}{area('Balcony', current.balcony)}{area('Terrace', current.terrace)}
            </dl>
          </div>
        </div>

        <div className="reveal">
          <div className="table-wrap">
            <table className="cfg-table">
              <caption>Unit-type summary (areas as printed on the developer’s published floor plans)</caption>
              <thead>
                <tr><th scope="col">Type</th><th scope="col">Configuration</th><th scope="col">Super built-up</th><th scope="col">Carpet</th><th scope="col">Balcony</th><th scope="col">Terrace</th><th scope="col"><span className="sr-only">Action</span></th></tr>
              </thead>
              <tbody id="cfgBody">
                {PLANS.map((p) => (
                  <tr key={p.id} hidden={!(filter === 'all' || p.group === filter)}>
                    <td>Type {p.id}</td>
                    <td data-label="Configuration">{p.cfg}</td>
                    <td data-label="Super built-up">{muted(p.sba, 'On request')}</td>
                    <td data-label="Carpet">{muted(p.carpet)}</td>
                    <td data-label="Balcony">{muted(p.balcony)}</td>
                    <td data-label="Terrace">{muted(p.terrace)}</td>
                    <td className="td-act"><button type="button" className="tbl-btn" onClick={() => jumpTo(p.id)}>View plan →</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="fineprint">Areas in sq ft. Type C area to be confirmed with the developer’s cost sheet. Final areas as per the agreement for sale.</p>
      </div>
    </section>
  );
}

export function MasterPlan() {
  const { openLightbox } = useUI();
  return (
    <section className="section masterplan" id="masterplan">
      <div className="container">
        <header className="sec-head sec-head--center reveal">
          <p className="eyebrow">Master Plan</p>
          <h2 className="h2">Three towers. <em>Forty-seven</em> ways to unwind.</h2>
          <p>Towers A, B and C rise around a central landscaped podium, with pools, lawns and courts tucked between them and the Mysore Road frontage facing Bangalore University.</p>
        </header>
        <div className="mp reveal">
          <button type="button" className="mp__img" aria-label="Open master plan full screen" onClick={() => openLightbox([{ src: `${IMG}Master-Plan-1.webp`, cap: 'Sattva Aaranya – Master Plan' }], 0)}>
            <img src={`${IMG}Master-Plan-1.webp`} alt="Sattva Aaranya master plan with numbered legend" loading="lazy" width="1920" height="1080" />
            <span className="mp__zoom"><Ic n="expand" />Tap to zoom</span>
          </button>
          <div className="mp__legend">
            {MASTER_LEGEND.map((g, i) => (
              <details key={g.title} open={i === 0}>
                <summary><span>{g.title}</span><em>{g.items.length}</em></summary>
                <ul>{g.items.map(([n, label]) => <li key={n}><b>{String(n).padStart(2, '0')}</b>{label}</li>)}</ul>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Amenities() {
  return (
    <section className="section amenities" id="amenities">
      <div className="container">
        <div className="pool-feature reveal">
          <figure className="pool-feature__img"><img src={`${IMG}aranya-pool.jpg`} alt="Infinity pool deck with palms and clubhouse pavilion" loading="lazy" width="1024" height="566" /></figure>
          <div className="pool-feature__text">
            <p className="eyebrow">Signature Amenity</p>
            <h2 className="h2">An infinity of <em>leisure</em></h2>
            <p>At podium level P3, a <strong>35-metre infinity pool</strong> frames skyline views and sunset reflections, high above the city.</p>
            <ul className="ticks">
              <li><Ic n="check" />35 m infinity lap pool</li>
              <li><Ic n="check" />Dedicated family pool</li>
              <li><Ic n="check" />Children’s pool</li>
              <li><Ic n="check" />Pool lounge &amp; party lawn</li>
            </ul>
          </div>
        </div>

        <header className="sec-head reveal">
          <div>
            <p className="eyebrow">Amenities</p>
            <h2 className="h2">Spaces for <em>connection &amp; comfort</em></h2>
          </div>
          <p className="sec-head__aside">Recreation, activity, wellness and community, all within the gates.</p>
        </header>

        <div className="amen-grid reveal-stagger">
          {AMENITIES.map(([name, img, wide]) => (
            <figure key={name} className={`amen${wide ? ' amen--wide' : ''}`}>
              <img src={IMG + img} alt="" loading="lazy" width="1155" height="650" />
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band" aria-label="Book a site visit" style={{ '--cta-bg': `url("${IMG}entrance-water-body-renders.webp")` }}>
      <div className="container cta-band__inner reveal">
        <div>
          <h2>See the forest view for yourself.</h2>
          <p>Free, no-obligation site visit with a Living Homez advisor, at a time that suits you.</p>
        </div>
        <div className="cta-band__btns">
          <ModalLink className="btn btn--gold" intent="Book Site Visit"><Ic n="calendar" />Book a Site Visit</ModalLink>
          <a href="https://wa.me/919535771316?text=Hi%2C%20I%27m%20interested%20in%20Sattva%20Aaranya.%20Please%20share%20details." target="_blank" rel="noopener" className="btn btn--ghost-light"><Ic n="whatsapp" />WhatsApp Us</a>
        </div>
      </div>
    </section>
  );
}

export function Location() {
  const [tab, setTab] = useState('connect');
  return (
    <section className="section location" id="location">
      <div className="container">
        <header className="sec-head reveal">
          <div>
            <p className="eyebrow">Location Advantages</p>
            <h2 className="h2">Perfectly poised on <em>Mysore Road</em></h2>
          </div>
          <p className="sec-head__aside">Kenchenhalli, near RR Nagar: between the pace of the city and the calm of 600 acres of campus greenery.</p>
        </header>

        <div className="loc-grid">
          <div className="loc-panel reveal">
            <div className="loc-tabs" role="tablist" aria-label="Nearby categories">
              {LOCATION_TABS.map((t) => (
                <button key={t.key} role="tab" className={`loc-tab${tab === t.key ? ' is-active' : ''}`} aria-selected={tab === t.key} onClick={() => setTab(t.key)}>
                  <Ic n={t.icon} />{t.label}
                </button>
              ))}
            </div>

            {LOCATION_TABS.map((t) => (
              <ul key={t.key} className={`loc-list${tab === t.key ? ' is-active' : ''}`}>
                {t.items.map(([name, dist, time]) => (
                  <li key={name}><span className="name">{name}</span><span className="dist">{dist}</span><span className="time">{time}</span></li>
                ))}
              </ul>
            ))}

            <div className="loc-note">
              <Ic n="road" />
              <div><strong>Bengaluru–Mysore Expressway</strong>The 10-lane expressway is close by, with the metro right at the gate.</div>
            </div>

            <div className="loc-panel__foot">
              <ModalLink className="btn btn--navy btn--sm" intent="Location Guide">Get Location Guide<Ic n="arrow" /></ModalLink>
              <a href="https://www.google.com/maps/search/?api=1&query=Jnanabharathi+Metro+Station+Mysore+Road+Bengaluru" target="_blank" rel="noopener" className="link-arrow">Open in Google Maps<Ic n="arrow" className="ic--sm" /></a>
            </div>
          </div>

          <div className="loc-visual reveal">
            <figure className="loc-visual__img">
              <img src={`${IMG}location-highlights-2-e1768894550257.webp`} alt="Aerial render of Sattva Aaranya beside the Bangalore University green belt" loading="lazy" width="1707" height="850" />
              <figcaption><Ic n="tree" />Bangalore University campus: 600 acres of protected green</figcaption>
            </figure>
            <div className="loc-visual__map">
              <div className="loc-visual__map-fallback"><Ic n="pin" /><strong>Kenchenhalli, Mysore Road</strong>Near Jnanabharathi Metro Station, Bengaluru</div>
              <iframe title="Map: Jnanabharathi Metro Station, Mysore Road" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Jnanabharathi%20Metro%20Station%2C%20Mysore%20Road%2C%20Bengaluru&z=15&output=embed" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Specs() {
  return (
    <section className="section specs" id="specs">
      <div className="container specs__grid">
        <div className="specs__intro reveal">
          <p className="eyebrow">Specifications</p>
          <h2 className="h2">Crafted in <em>stone, glass &amp; wood</em></h2>
          <p>Aaranya’s architecture puts natural materials in conversation with the landscape, with every pathway, elevation and corner shaped with intent.</p>
          <p>The detailed specification schedule is shared through the developer’s official specification sheet. Ask your advisor for the latest version.</p>
          <ModalLink className="btn btn--gold" intent="Specification Sheet"><Ic n="file" />Request Specification Sheet</ModalLink>
        </div>
        <div className="spec-cards reveal-stagger">
          {SPECS.map(([icon, title, sub]) => (
            <div className="spec" key={title}>
              <Ic n={icon} /><h3>{title}</h3><p>{sub}</p>
              <span className="spec__lock"><Ic n="lock" className="ic--sm" />On request</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Price() {
  return (
    <section className="section price" id="price">
      <div className="container">
        <header className="sec-head sec-head--center reveal">
          <p className="eyebrow">Price</p>
          <h2 className="h2">Sattva Aaranya <em>price list</em></h2>
          <p>Starting from <strong className="gold">₹3.16 Cr onwards*</strong>. Unit-wise pricing depends on tower, floor and facing, so ask for the latest cost sheet.</p>
        </header>

        <div className="price-grid reveal-stagger">
          {PRICES.map((p) => (
            <article key={p.cfg} className={`price-card${p.featured ? ' price-card--featured' : ''}`}>
              {p.featured && <span className="ribbon">{p.featured}</span>}
              <p className="price-card__cfg">{p.cfg}</p>
              <p className="price-card__types">{p.types}</p>
              <p className="price-card__area">{p.area}</p>
              <div className="price-card__price"><span className="blur">₹ X.XX Cr</span><span className="price-card__tag">Price on request</span></div>
              <ModalLink className={`btn ${p.featured ? 'btn--gold' : 'btn--outline'} btn--block`} intent={p.intent}>Check Price</ModalLink>
            </article>
          ))}
        </div>

        <div className="costsheet reveal">
          <div className="costsheet__icon"><Ic n="receipt" className="ic--lg" /></div>
          <div className="costsheet__text">
            <h3>Get the complete cost sheet</h3>
            <p>Base price, floor-rise, car parking, statutory charges and the payment plan in one document.</p>
          </div>
          <ModalLink className="btn btn--navy" intent="Unlock Cost Sheet"><Ic n="lock" />Unlock Cost Sheet</ModalLink>
        </div>
        <p className="fineprint center">*Starting price as listed by Living Homez. Prices are subject to change; the final price, taxes and charges are as per the developer’s official cost sheet.</p>
      </div>
    </section>
  );
}
