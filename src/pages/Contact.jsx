import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Globe, Send, CircleCheck, CircleAlert, LoaderCircle, MessageSquare } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/Ui';
import SocialIcons from '../components/SocialIcons';
import { site, inquiryTypes, hasContactDetails } from '../config/site';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{7,20}$/;
const empty = { fullName: '', company: '', email: '', phone: '', subject: '', inquiryType: '', message: '', website: '' };

function validate(v) {
  const e = {};
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (v.subject.trim().length < 3) e.subject = 'Please enter a subject.';
  if (!inquiryTypes.some((t) => t.value === v.inquiryType)) e.inquiryType = 'Please select an inquiry type.';
  if (v.message.trim().length < 10) e.message = 'Please enter a message of at least 10 characters.';
  if (v.message.length > 5000) e.message = 'Message is too long (max 5000 characters).';
  return e;
}

export default function Contact() {
  usePageMeta(
    'Contact Us',
    'Contact Avyoma Systems for business inquiries, product information, BOSS demo requests, partnerships or technical support.',
    '/contact'
  );
  const [params] = useSearchParams();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverMsg, setServerMsg] = useState('');
  const startedAt = useRef(Date.now());
  const sending = useRef(false);

  useEffect(() => {
    const inq = params.get('inquiry');
    if (inq && inquiryTypes.some((t) => t.value === inq)) {
      setValues((v) => ({
        ...v,
        inquiryType: inq,
        subject:
          inq === 'boss-demo'
            ? v.subject || 'BOSS demo request'
            : v.subject === 'BOSS demo request' ? '' : v.subject,
      }));
    }
  }, [params]);

  const onChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  };
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (sending.current) return; // prevent duplicate submissions
    const errs = validate(values);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(empty).map((k) => [k, true])));
    if (Object.keys(errs).length) {
      document.querySelector(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    if (import.meta.env.VITE_PREVIEW === 'true') {
      setStatus('error');
      setServerMsg('This is a design preview, so messages are not sent from here. Run the full project with SMTP configured to send real emails.');
      return;
    }
    sending.current = true;
    setStatus('sending');
    setServerMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, elapsedMs: Date.now() - startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.message || 'We could not send your message. Please try again.');
      }
      setStatus('success');
      setServerMsg(data.message);
      setValues(empty);
      setTouched({});
      startedAt.current = Date.now();
    } catch (err) {
      setStatus('error');
      setServerMsg(
        err instanceof TypeError
          ? 'Unable to reach the server. Please check your connection and try again.'
          : err.message
      );
    } finally {
      sending.current = false;
    }
  }

  const field = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange,
    onBlur,
    'aria-invalid': touched[name] && errors[name] ? 'true' : undefined,
    'aria-describedby': touched[name] && errors[name] ? `${name}-error` : undefined,
  });
  const Err = ({ name }) =>
    touched[name] && errors[name] ? <span className="field__error" id={`${name}-error`}>{errors[name]}</span> : null;

  const { emails, phones, address, hours, website } = site.contact;
  const tel = (p) => `tel:${p.replace(/[^\d+]/g, '')}`;

  return (
    <>
      <PageHero
        image="who-we-are.jpg" flip
        eyebrow="Contact Us"
        title="Let's Build Something Great Together"
        text="Have a question, business inquiry, or interested in our solutions? We'd love to hear from you."
      />

      <section className="section contact-section section-decor">
        <div className="container contact">
          <div className="contact__form-wrap reveal reveal--left" id="contact-form">
            {status === 'success' ? (
              <div className="form-success" role="status">
                <span className="form-success__icon"><CircleCheck size={40} /></span>
                <h2>Thank you — your message has been sent.</h2>
                <p>{serverMsg || 'Our team will get back to you shortly.'}</p>
                <button className="btn btn--outline" onClick={() => { setStatus('idle'); setServerMsg(''); }}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit} noValidate>
                <div className="form__head">
                  <h2>Send us a message</h2>
                  <p>Fields marked <span className="req">*</span> are required.</p>
                </div>

                {status === 'error' && (
                  <div className="alert alert--error" role="alert">
                    <CircleAlert size={20} /> <span>{serverMsg}</span>
                  </div>
                )}

                <div className="form__grid">
                  <div className="field">
                    <label htmlFor="fullName">Full Name <span className="req">*</span></label>
                    <input type="text" autoComplete="name" placeholder="Your full name" maxLength={100} {...field('fullName')} />
                    <Err name="fullName" />
                  </div>
                  <div className="field">
                    <label htmlFor="company">Company Name / Organization</label>
                    <input type="text" autoComplete="organization" placeholder="Your company or organization" maxLength={150} {...field('company')} />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email Address <span className="req">*</span></label>
                    <input type="email" autoComplete="email" placeholder="you@company.com" maxLength={150} {...field('email')} />
                    <Err name="email" />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" autoComplete="tel" placeholder="+91 00000 00000" maxLength={20} {...field('phone')} />
                    <Err name="phone" />
                  </div>
                  <div className="field">
                    <label htmlFor="subject">Subject <span className="req">*</span></label>
                    <input type="text" placeholder="How can we help?" maxLength={150} {...field('subject')} />
                    <Err name="subject" />
                  </div>
                  <div className="field">
                    <label htmlFor="inquiryType">Inquiry Type <span className="req">*</span></label>
                    <select {...field('inquiryType')}>
                      <option value="" disabled>Select an inquiry type</option>
                      {inquiryTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                    <Err name="inquiryType" />
                  </div>
                  <div className="field field--full">
                    <label htmlFor="message">Message <span className="req">*</span></label>
                    <textarea rows={6} placeholder="Tell us about your requirements…" maxLength={5000} {...field('message')} />
                    <div className="field__meta">
                      <Err name="message" />
                      <span className="field__count">{values.message.length}/5000</span>
                    </div>
                  </div>

                  {/* Honeypot — hidden from people, attractive to bots */}
                  <div className="hp" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
                  </div>
                </div>

                <div className="form__foot">
                  <p className="form__privacy">By submitting, you agree that we may use your details to respond to your inquiry.</p>
                  <button type="submit" className="btn btn--primary btn--lg" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                    {status === 'sending' ? (<><LoaderCircle size={18} className="spin" /> Sending…</>) : (<>Send Message <Send size={18} /></>)}
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="contact__info reveal reveal--right" id="contact-details">
            <div className="info-card">
              <h2>Get in touch</h2>
              <p>Ready to transform your operations? Whether you are exploring BOSS, considering a partnership or need support, our team is ready to help.</p>
              {hasContactDetails ? (
                <ul className="info-list">
                  {phones.length > 0 && <li><span className="icon-tile icon-tile--sm icon-tile--light"><Phone size={18} /></span><div><small>Phone</small>{phones.map((p) => <a key={p} href={tel(p)}>{p}</a>)}</div></li>}
                  {emails.length > 0 && <li><span className="icon-tile icon-tile--sm icon-tile--light"><Mail size={18} /></span><div><small>Email</small>{emails.map((e) => <a key={e} href={`mailto:${e}`}>{e}</a>)}</div></li>}
                  {address && <li><span className="icon-tile icon-tile--sm icon-tile--light"><MapPin size={18} /></span><div><small>Address</small><span>{address}</span></div></li>}
                  {website && <li><span className="icon-tile icon-tile--sm icon-tile--light"><Globe size={18} /></span><div><small>Website</small><span>{website}</span></div></li>}
                  {hours && <li><span className="icon-tile icon-tile--sm icon-tile--light"><Clock size={18} /></span><div><small>Business Hours</small><span>{hours}</span></div></li>}
                </ul>
              ) : (
                <div className="info-empty">
                  <MessageSquare size={20} />
                  <span>The quickest way to reach us is the contact form — we respond to every inquiry.</span>
                </div>
              )}
              {site.social.length > 0 && (
                <div className="info-social">
                  <small>Follow us</small>
                  <SocialIcons links={site.social} className="social--dark" />
                </div>
              )}
            </div>
            <div className="info-demo">
              <h3>Interested in BOSS?</h3>
              <p>Choose “BOSS Demo Request” as the inquiry type and we'll arrange a personalized walkthrough.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
