import { useMemo, useRef, useState } from 'react';
import { wa } from '../data.jsx';
import { Ic, useUI } from '../ui.jsx';

/*
 * Lead submission. Demo only: resolves immediately.
 * Before going live, POST `data` to the Living Homez CRM / Elementor Forms endpoint, e.g.
 * return fetch('/wp-json/livinghomez/v1/lead', { method: 'POST', body: JSON.stringify(data) });
 */
export function submitLead(data) {
  return Promise.resolve(data);
}

const CONFIGS = ['3 BHK', '3 BHK + Staff', '4 BHK + Staff', 'Not sure yet'];
const SLOTS = ['Morning (10 am – 1 pm)', 'Afternoon (1 pm – 4 pm)', 'Evening (4 pm – 7 pm)'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function nextDays() {
  const out = [];
  for (let i = 1; i <= 4; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    out.push({
      value: `${d.getDate()} ${MONTHS[d.getMonth()]} (${DAYS[d.getDay()]})`,
      label: i === 1 ? 'Tmrw' : DAYS[d.getDay()],
      date: d.getDate(),
    });
  }
  return out;
}

/* variant: 'hero' | 'modal' | 'visit' */
export default function LeadForm({ variant, intent = '' }) {
  const { toast } = useUI();
  const p = { hero: 'hf', modal: 'mf', visit: 'vf' }[variant];
  const isVisit = variant === 'visit';
  const source = { hero: 'Hero form', modal: 'Modal form', visit: 'Site visit form' }[variant];
  const days = useMemo(() => (isVisit ? nextDays() : []), [isVisit]);

  const [v, setV] = useState({ name: '', phone: '', email: '', config: '', slot: '', day: days[0]?.value || '', consent: true });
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
    if (!isVisit && v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) x.email = 'Enter a valid email';
    if (!isVisit && !v.config) x.config = 'Please choose an option';
    if (isVisit && !v.slot) x.slot = 'Please choose an option';
    setErr(x);
    let ok = !Object.keys(x).length;
    if (!v.consent) { toast('Please accept the contact consent'); ok = false; }
    if (!ok) {
      requestAnimationFrame(() => formRef.current?.querySelector('.is-invalid input, .is-invalid select')?.focus());
      return;
    }

    const data = isVisit
      ? { name: v.name, phone: v.phone, day: v.day, slot: v.slot }
      : { name: v.name, phone: v.phone, email: v.email, config: v.config, ...(variant === 'modal' ? { intent } : {}) };
    Object.assign(data, { source, project: 'Sattva Aaranya' });

    setBusy(true);
    submitLead(data).then(() => {
      setBusy(false);
      const msg = `Hi Living Homez, I am ${data.name.trim()}. I am interested in Sattva Aaranya`
        + (data.config ? ` (${data.config})` : '')
        + (data.day ? `. I would like a site visit on ${data.day}${data.slot ? `, ${data.slot}` : ''}` : '')
        + (data.intent ? `. Request: ${data.intent}` : '') + '.';
      setDone({ first: data.name.trim().split(' ')[0], phone: data.phone, msg });
    });
  };

  if (done) {
    return (
      <div className="form-success">
        <div className="form-success__icon"><Ic n="check" /></div>
        <h3>Thank you, {done.first}!</h3>
        <p>A Living Homez advisor will call you on +91 {done.phone} shortly.</p>
        <a className="btn btn--gold btn--block" target="_blank" rel="noopener" href={wa(done.msg)}>
          <Ic n="whatsapp" />Get it instantly on WhatsApp
        </a>
      </div>
    );
  }

  const field = (k, extra = '') => `field${extra}${err[k] ? ' is-invalid' : ''}`;
  const errSpan = (k) => err[k] && <span className="err">{err[k]}</span>;

  return (
    <form className="lead-form" noValidate onSubmit={onSubmit} ref={formRef} data-source={source}>
      {variant === 'modal' && <input type="hidden" name="intent" value={intent} />}

      <div className={field('name')}>
        <input type="text" name="name" id={`${p}-name`} placeholder=" " autoComplete="name" required value={v.name} onChange={set('name')} />
        <label htmlFor={`${p}-name`}>Full name</label>
        {errSpan('name')}
      </div>

      <div className={field('phone', ' field--phone')}>
        <span className="cc">+91</span>
        <input type="tel" name="phone" id={`${p}-phone`} placeholder=" " inputMode="numeric" maxLength={10} autoComplete="tel-national" required value={v.phone} onChange={set('phone')} />
        <label htmlFor={`${p}-phone`}>Mobile number</label>
        {errSpan('phone')}
      </div>

      {!isVisit && (
        <>
          <div className={field('email')}>
            <input type="email" name="email" id={`${p}-email`} placeholder=" " autoComplete="email" value={v.email} onChange={set('email')} />
            <label htmlFor={`${p}-email`}>Email (optional)</label>
            {errSpan('email')}
          </div>
          <div className={field('config', ' field--select')}>
            <select name="config" id={`${p}-config`} required value={v.config} onChange={set('config')} className={v.config ? 'has-value' : ''}>
              <option value="" disabled hidden></option>
              {CONFIGS.map((c) => <option key={c}>{c}</option>)}
            </select>
            <label htmlFor={`${p}-config`}>Preferred configuration</label>
            {errSpan('config')}
          </div>
        </>
      )}

      {isVisit && (
        <>
          <fieldset className="day-pick">
            <legend>Preferred day</legend>
            <div className="day-pick__opts" id="dayPick">
              {days.map((d) => (
                <label key={d.value}>
                  <input type="radio" name="day" value={d.value} checked={v.day === d.value} onChange={set('day')} />
                  <span><b>{d.label}</b><i>{d.date}</i></span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className={field('slot', ' field--select')}>
            <select name="slot" id={`${p}-slot`} required value={v.slot} onChange={set('slot')} className={v.slot ? 'has-value' : ''}>
              <option value="" disabled hidden></option>
              {SLOTS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <label htmlFor={`${p}-slot`}>Preferred time</label>
            {errSpan('slot')}
          </div>
        </>
      )}

      <label className="consent">
        <input type="checkbox" name="consent" checked={v.consent} onChange={set('consent')} required />
        <span>{isVisit ? 'I agree to be contacted by Living Homez.' : 'I agree to be contacted by Living Homez via call, SMS or WhatsApp.'}</span>
      </label>

      {variant === 'hero' && (
        <>
          <button type="submit" className="btn btn--navy btn--block" disabled={busy}>Get Cost Sheet<Ic n="arrow" /></button>
          <p className="form-note"><Ic n="shield" className="ic--sm" />Your details are safe with us. No spam.</p>
        </>
      )}
      {variant === 'modal' && <button type="submit" className="btn btn--gold btn--block" disabled={busy}>Submit<Ic n="arrow" /></button>}
      {variant === 'visit' && <button type="submit" className="btn btn--gold btn--block" disabled={busy}>Schedule Site Visit<Ic n="arrow" /></button>}
    </form>
  );
}
