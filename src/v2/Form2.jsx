import { createContext, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { wa } from '../data.jsx';
import { submitLead } from '../components/LeadForm.jsx';

/* openEnquiry(intent), openLightbox(items, index) */
export const UI2 = createContext(null);
export const useUI2 = () => useContext(UI2);

const CONFIGS = ['3 BHK', '3 BHK + Staff', '4 BHK + Staff', 'Not sure yet'];
const SLOTS = ['Morning, 10 am – 1 pm', 'Afternoon, 1 – 4 pm', 'Evening, 4 – 7 pm'];

function nextDays() {
  const out = [];
  for (let i = 1; i <= 4; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    out.push({
      value: d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
      wd: i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'long' }),
      dm: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    });
  }
  return out;
}

/* mode: 'enquiry' | 'visit'. `dark` renders on a navy background. */
export function Form2({ mode = 'enquiry', intent = '', source, dark = false, submitLabel }) {
  const uid = useId();
  const visit = mode === 'visit';
  const days = useMemo(() => nextDays(), []);
  const [v, setV] = useState({ name: '', phone: '', email: '', config: '', day: days[0].value, slot: '', consent: true });
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const formRef = useRef(null);

  const set = (k) => (e) => {
    let val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    if (k === 'phone') val = val.replace(/\D/g, '').slice(0, 10);
    setV((s) => ({ ...s, [k]: val }));
    if (err[k]) setErr((s) => ({ ...s, [k]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const x = {};
    if (v.name.trim().length < 2) x.name = 'Please enter your name';
    if (!/^[6-9]\d{9}$/.test(v.phone)) x.phone = 'Enter a valid 10-digit mobile number';
    if (!visit && v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) x.email = 'Check the email address';
    if (!visit && !v.config) x.config = 'Choose a configuration';
    if (visit && !v.slot) x.slot = 'Choose a time';
    if (!v.consent) x.consent = 'Please agree so we can contact you';
    setErr(x);
    if (Object.keys(x).length) {
      requestAnimationFrame(() => formRef.current?.querySelector('.is-err input, .is-err select')?.focus());
      return;
    }
    const data = visit
      ? { name: v.name, phone: v.phone, day: v.day, slot: v.slot }
      : { name: v.name, phone: v.phone, email: v.email, config: v.config };
    Object.assign(data, { intent, source, project: 'Sattva Aaranya', page: 'Landing page 2' });
    setBusy(true);
    submitLead(data).then(() => {
      setBusy(false);
      const msg = `Hi Living Homez, I am ${data.name.trim()}. I am interested in Sattva Aaranya`
        + (data.config ? ` (${data.config})` : '')
        + (data.day ? `. I would like a site visit on ${data.day}, ${data.slot}` : '')
        + (intent ? `. Request: ${intent}` : '') + '.';
      setDone({ first: data.name.trim().split(' ')[0], phone: data.phone, msg });
    });
  };

  if (done) {
    return (
      <div className={`lx-done${dark ? ' is-dark' : ''}`} role="status">
        <p className="lx-done__title">Thank you, {done.first}.</p>
        <p>{visit ? 'Your visit request is in.' : 'Your request is in.'} An advisor will call you on +91 {done.phone} shortly.</p>
        <a className="lx-link" href={wa(done.msg)} target="_blank" rel="noopener">Continue on WhatsApp</a>
      </div>
    );
  }

  const id = (k) => `${uid}-${k}`;
  const cls = (k, extra = '') => `lx-field${extra}${err[k] ? ' is-err' : ''}`;
  const msg = (k) => err[k] && <span className="lx-field__err">{err[k]}</span>;

  return (
    <form className={`lx-form${dark ? ' is-dark' : ''}`} noValidate onSubmit={onSubmit} ref={formRef}>
      <div className="lx-form__row">
        <div className={cls('name')}>
          <label htmlFor={id('name')}>Name</label>
          <input id={id('name')} autoComplete="name" value={v.name} onChange={set('name')} />
          {msg('name')}
        </div>
        <div className={cls('phone', ' lx-field--phone')}>
          <label htmlFor={id('phone')}>Mobile</label>
          <div className="lx-field__phone">
            <span>+91</span>
            <input id={id('phone')} type="tel" inputMode="numeric" autoComplete="tel-national" value={v.phone} onChange={set('phone')} />
          </div>
          {msg('phone')}
        </div>
      </div>

      {!visit && (
        <div className="lx-form__row">
          <div className={cls('email')}>
            <label htmlFor={id('email')}>Email <em>optional</em></label>
            <input id={id('email')} type="email" autoComplete="email" value={v.email} onChange={set('email')} />
            {msg('email')}
          </div>
          <div className={cls('config', ' lx-field--select')}>
            <label htmlFor={id('config')}>Residence</label>
            <select id={id('config')} value={v.config} onChange={set('config')}>
              <option value="" disabled>Select</option>
              {CONFIGS.map((c) => <option key={c}>{c}</option>)}
            </select>
            {msg('config')}
          </div>
        </div>
      )}

      {visit && (
        <>
          <fieldset className="lx-days">
            <legend>Day</legend>
            <div className="lx-days__row">
              {days.map((d) => (
                <label key={d.value} className={v.day === d.value ? 'is-on' : undefined}>
                  <input type="radio" name={id('day')} value={d.value} checked={v.day === d.value} onChange={set('day')} />
                  <span>{d.wd}</span>{d.dm}
                </label>
              ))}
            </div>
          </fieldset>
          <div className={cls('slot', ' lx-field--select')}>
            <label htmlFor={id('slot')}>Time</label>
            <select id={id('slot')} value={v.slot} onChange={set('slot')}>
              <option value="" disabled>Select</option>
              {SLOTS.map((s) => <option key={s}>{s}</option>)}
            </select>
            {msg('slot')}
          </div>
        </>
      )}

      <label className={`lx-consent${err.consent ? ' is-err' : ''}`}>
        <input type="checkbox" checked={v.consent} onChange={set('consent')} />
        <span>I agree to be contacted by Living Homez by call, SMS or WhatsApp.</span>
      </label>
      {msg('consent')}

      <button type="submit" className={`lx-btn ${dark ? 'lx-btn--gold' : 'lx-btn--dark'} lx-btn--block`} disabled={busy}>
        {busy ? 'Sending…' : (submitLabel || (visit ? 'Request visit' : 'Send request'))}
      </button>
    </form>
  );
}

const TITLES = {
  Brochure: 'Receive the brochure',
  'Cost sheet': 'Request the cost sheet',
  'Floor plans': 'Receive the floor plans',
  'Specification sheet': 'Request the specification sheet',
  'Site visit': 'Book a site visit',
  'Call back': 'Request a call back',
  'EMI Calculation': 'Help with EMI',
  'Home Loan Eligibility': 'Home loan eligibility',
};

function titleFor(intent = '') {
  if (intent.startsWith('Price: ')) return `Price for ${intent.slice(7)}`;
  if (intent.startsWith('Residence: ')) return intent.slice(11);
  return TITLES[intent] || 'Enquire about Aaranya';
}

/* Enquiry drawer that slides in from the right */
export function Drawer({ intent, nonce, onClose }) {
  const open = intent != null;
  const panel = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => panel.current?.querySelector('input')?.focus(), 250);
    return () => clearTimeout(t);
  }, [open, nonce]);

  return (
    <div className={`lx-drawer${open ? ' is-open' : ''}`} aria-hidden={!open}>
      <div className="lx-drawer__bg" onClick={onClose} />
      <aside className="lx-drawer__panel" role="dialog" aria-modal="true" aria-labelledby="lx-drawer-title" ref={panel}>
        <button type="button" className="lx-drawer__x" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
        <p className="lx-kicker">Sattva Aaranya · Living Homez</p>
        <h2 id="lx-drawer-title">{titleFor(intent || '')}</h2>
        <p className="lx-drawer__sub">Leave your number and a Living Homez advisor will call you back.</p>
        {open && (
          <Form2
            key={nonce}
            mode={intent === 'Site visit' ? 'visit' : 'enquiry'}
            intent={intent}
            source="Drawer form"
          />
        )}
        <div className="lx-drawer__foot">
          <a href="tel:+919535771316">+91 95357 71316</a>
          <a href={wa("Hi, I'm interested in Sattva Aaranya.")} target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </aside>
    </div>
  );
}
