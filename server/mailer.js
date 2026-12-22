import nodemailer from 'nodemailer';
import { INQUIRY_TYPES } from './validation.js';

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let transporter;

// Company inbox for website messages. CONTACT_RECIPIENT in .env can override it.
export const DEFAULT_RECIPIENT = 'info@avyomasystems.com';
const recipient = () => (process.env.CONTACT_RECIPIENT || '').trim() || DEFAULT_RECIPIENT;

export function mailConfigStatus() {
  const missing = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS'].filter(
    (k) => !process.env[k] || /example\.com|your-/.test(process.env[k])
  );
  return { ready: missing.length === 0, missing };
}

export function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: String(process.env.SMTP_SECURE).toLowerCase() === 'true' || port === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
      tls: process.env.SMTP_ALLOW_SELF_SIGNED === 'true' ? { rejectUnauthorized: false } : undefined,
      connectionTimeout: 15000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });
  }
  return transporter;
}

function renderHtml(d, meta) {
  const row = (k, v) =>
    v ? `<tr><td style="padding:10px 14px;color:#5d6676;width:160px;border-bottom:1px solid #DDE6F0;font-size:14px">${k}</td><td style="padding:10px 14px;color:#040C22;border-bottom:1px solid #DDE6F0;font-size:14px">${v}</td></tr>` : '';
  return `<!doctype html><html><body style="margin:0;background:#F1F5FA;font-family:Segoe UI,Arial,sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F1F5FA;padding:28px 12px"><tr><td align="center">
  <table width="640" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #DDE6F0">
    <tr><td style="background:#07122E;padding:22px 26px">
      <div style="color:#7FB3DF;font-size:12px;letter-spacing:2px;text-transform:uppercase;font-weight:600">Avyoma Systems · Website</div>
      <div style="color:#ffffff;font-size:20px;font-weight:700;margin-top:6px">New ${esc(INQUIRY_TYPES[d.inquiryType])}</div>
    </td></tr>
    <tr><td style="padding:8px 12px 0"><table width="100%" cellpadding="0" cellspacing="0">
      ${row('Full name', esc(d.fullName))}
      ${row('Company / Organization', esc(d.company))}
      ${row('Email', `<a href="mailto:${esc(d.email)}" style="color:#0A62A4">${esc(d.email)}</a>`)}
      ${row('Phone', esc(d.phone))}
      ${row('Inquiry type', esc(INQUIRY_TYPES[d.inquiryType]))}
      ${row('Subject', esc(d.subject))}
    </table></td></tr>
    <tr><td style="padding:20px 26px">
      <div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#5d6676;margin-bottom:8px">Message</div>
      <div style="white-space:pre-wrap;line-height:1.6;color:#040C22;font-size:15px;background:#F1F5FA;border-radius:10px;padding:16px">${esc(d.message)}</div>
    </td></tr>
    <tr><td style="padding:14px 26px 22px;color:#8a97ad;font-size:12px">Submitted ${esc(meta.time)} · Reply directly to this email to respond to ${esc(d.fullName)}.</td></tr>
  </table></td></tr></table></body></html>`;
}

function renderText(d, meta) {
  return [
    `New ${INQUIRY_TYPES[d.inquiryType]} — Avyoma Systems website`,
    '',
    `Full name:    ${d.fullName}`,
    `Company / Org: ${d.company || '-'}`,
    `Email:        ${d.email}`,
    `Phone:        ${d.phone || '-'}`,
    `Inquiry type: ${INQUIRY_TYPES[d.inquiryType]}`,
    `Subject:      ${d.subject}`,
    '',
    'Message:',
    d.message,
    '',
    `Submitted: ${meta.time}`,
  ].join('\n');
}

export async function sendContactEmail(d) {
  const meta = { time: new Date().toUTCString() };
  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  const t = getTransporter();
  const info = await t.sendMail({
    from,
    to: recipient(),
    replyTo: `"${d.fullName.replace(/"/g, '')}" <${d.email}>`,
    subject: `[Website] ${INQUIRY_TYPES[d.inquiryType]}: ${d.subject}`,
    text: renderText(d, meta),
    html: renderHtml(d, meta),
  });

  if (String(process.env.SEND_AUTO_REPLY).toLowerCase() === 'true') {
    // Best effort — a failed acknowledgement must not fail the main submission.
    t.sendMail({
      from,
      to: d.email,
      subject: 'We received your message — Avyoma Systems',
      text: `Hello ${d.fullName},\n\nThank you for contacting Avyoma Systems. We have received your ${INQUIRY_TYPES[d.inquiryType].toLowerCase()} and our team will respond soon.\n\nSubject: ${d.subject}\n\nBest regards,\nAvyoma Systems`,
    }).catch((err) => console.warn('[mail] auto-reply failed:', err.message));
  }
  return info;
}
