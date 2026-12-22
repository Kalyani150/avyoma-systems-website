/**
 * Sends one real test email using the settings in .env, so you can confirm
 * that website messages reach the company inbox.
 *   npm run check:email
 */
import 'dotenv/config';
import { mailConfigStatus, getTransporter, sendContactEmail, DEFAULT_RECIPIENT } from '../server/mailer.js';

const cfg = mailConfigStatus();
if (!cfg.ready) {
  console.error('\n✘ Email is not set up yet. Fill in these values in .env:', cfg.missing.join(', '), '\n');
  process.exit(1);
}

console.log(`\nConnecting to ${process.env.SMTP_HOST}:${process.env.SMTP_PORT} as ${process.env.SMTP_USER} …`);
try {
  await getTransporter().verify();
  console.log('✔ Login to the email server worked');
} catch (err) {
  console.error('✘ Could not log in to the email server:', err.message);
  console.error('  Check SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER and SMTP_PASS (use an app password).\n');
  process.exit(1);
}

try {
  const info = await sendContactEmail({
    fullName: 'Website Test',
    company: 'Avyoma Systems',
    email: process.env.SMTP_USER,
    phone: '',
    subject: 'Test message from the website contact form',
    inquiryType: 'general',
    message: 'If you can read this, the website contact form is connected to this inbox correctly.',
  });
  console.log(`✔ Test email sent to ${process.env.CONTACT_RECIPIENT || DEFAULT_RECIPIENT} (id ${info.messageId})`);
  console.log('  Check that inbox (and the spam folder) now.\n');
  process.exit(0);
} catch (err) {
  console.error('✘ Sending failed:', err.message, '\n');
  process.exit(1);
}
