export const INQUIRY_TYPES = {
  general: 'General Inquiry',
  product: 'Product Inquiry',
  'boss-demo': 'BOSS Demo Request',
  partnership: 'Business Partnership',
  support: 'Technical Support',
  other: 'Other',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{7,20}$/;
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
// Strip CR/LF from single-line fields to prevent email header injection.
const line = (v, max) => str(v, max).replace(/[\r\n]+/g, ' ');

/** Server-side validation — never trust the browser. Returns { data, errors }. */
export function validateContact(body = {}) {
  const data = {
    fullName: line(body.fullName, 100),
    company: line(body.company, 150),
    email: line(body.email, 150).toLowerCase(),
    phone: line(body.phone, 20),
    subject: line(body.subject, 150),
    inquiryType: line(body.inquiryType, 30),
    message: str(body.message, 5000),
  };
  const errors = {};
  if (data.fullName.length < 2) errors.fullName = 'Please enter your full name.';
  if (!EMAIL_RE.test(data.email)) errors.email = 'Please enter a valid email address.';
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = 'Please enter a valid phone number.';
  if (data.subject.length < 3) errors.subject = 'Please enter a subject.';
  if (!INQUIRY_TYPES[data.inquiryType]) errors.inquiryType = 'Please select an inquiry type.';
  if (data.message.length < 10) errors.message = 'Please enter a message of at least 10 characters.';
  if (typeof body.message === 'string' && body.message.length > 5000) errors.message = 'Message is too long (max 5000 characters).';
  return { data, errors };
}

/** Lightweight spam heuristics in addition to rate limiting. */
export function spamCheck(body = {}) {
  if (typeof body.website === 'string' && body.website.trim() !== '') return 'honeypot';
  const elapsed = Number(body.elapsedMs);
  if (Number.isFinite(elapsed) && elapsed < 3000) return 'too-fast';
  const links = (String(body.message || '').match(/https?:\/\//gi) || []).length;
  if (links > 3) return 'too-many-links';
  return null;
}
