/**
 * End-to-end email delivery test.
 * Starts a local SMTP server that captures messages, starts the API pointed at it,
 * submits the contact form through HTTP and verifies the email actually arrives.
 *   npm run test:email
 */
import { SMTPServer } from 'smtp-server';
import { spawn } from 'node:child_process';
import { simpleParser } from 'mailparser';

const SMTP_PORT = 2525, API_PORT = 5055;
const received = [];
const smtp = new SMTPServer({
  authOptional: true, disabledCommands: ['STARTTLS'],
  onAuth(auth, _s, cb) { cb(null, { user: auth.username }); },
  onData(stream, session, cb) {
    let raw = '';
    stream.on('data', (c) => (raw += c));
    stream.on('end', async () => { const parsed = await simpleParser(raw); received.push({ to: session.envelope.rcptTo.map((r) => r.address), raw, parsed }); cb(); });
  },
});
await new Promise((r) => smtp.listen(SMTP_PORT, r));

const api = spawn('node', ['server/index.js'], {
  env: { ...process.env, PORT: API_PORT, SMTP_HOST: '127.0.0.1', SMTP_PORT, SMTP_SECURE: 'false', SMTP_USER: 'tester', SMTP_PASS: 'secret',
    MAIL_FROM: 'Website <no-reply@avyoma.test>', CONTACT_RECIPIENT: 'inbox@avyoma.test', SEND_AUTO_REPLY: 'false', ALLOWED_ORIGINS: '', SMTP_VERIFY_ON_START: 'false', CONTACT_RATE_LIMIT: '8' },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let log = '';
api.stdout.on('data', (d) => (log += d)); api.stderr.on('data', (d) => (log += d));
await new Promise((r) => setTimeout(r, 1200));

const post = (body) => fetch(`http://localhost:${API_PORT}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(async (r) => ({ status: r.status, body: await r.json() }));
const valid = { fullName: 'Test Visitor', company: 'Acme <b>Ltd</b>', email: 'visitor@example.org', phone: '+91 98765 43210', subject: 'BOSS demo request', inquiryType: 'boss-demo', message: 'We would like a demo of BOSS for our finance team.', website: '', elapsedMs: 8000 };

let pass = 0, fail = 0;
const check = (name, cond) => { cond ? pass++ : fail++; console.log(`${cond ? '✔' : '✘'} ${name}`); };

const r1 = await post(valid);
await new Promise((r) => setTimeout(r, 400));
check('valid submission returns ok', r1.status === 200 && r1.body.ok);
check('email delivered to CONTACT_RECIPIENT', received.length === 1 && received[0].to.includes('inbox@avyoma.test'));
check('email contains visitor details', received[0]?.raw.includes('visitor@example.org') && received[0]?.raw.includes('BOSS Demo Request'));
check('Reply-To set to visitor', /Reply-To:.*visitor@example\.org/i.test(received[0]?.raw || ''));
check('HTML is escaped', received[0]?.parsed.html.includes('Acme &lt;b&gt;Ltd&lt;/b&gt;') && !received[0]?.parsed.html.includes('<b>Ltd'));

const r2 = await post(valid);
check('duplicate submission not re-sent', r2.body.duplicate === true && received.length === 1);

const r3 = await post({ ...valid, email: 'not-an-email', fullName: '', message: 'hi' });
check('invalid fields rejected with 400 + field errors', r3.status === 400 && r3.body.errors.email && r3.body.errors.fullName && r3.body.errors.message);

const r4 = await post({ ...valid, message: 'Different message from a bot here', website: 'http://spam.biz' });
check('honeypot submission silently dropped', r4.body.ok && received.length === 1);

const r5 = await post({ ...valid, message: 'Too fast submission body text', elapsedMs: 500 });
check('too-fast submission silently dropped', r5.body.ok && received.length === 1);

const r6 = await post({ ...valid, subject: 'Injected\r\nBcc: evil@x.com', message: 'Header injection attempt message' });
await new Promise((r) => setTimeout(r, 400));
check('header injection neutralised', r6.body.ok && received.length === 2 && !/^Bcc:/mi.test(received.at(-1).raw) && received.at(-1).to.length === 1);

// SMTP failure path
smtp.close();
await new Promise((r) => setTimeout(r, 300));
const r7 = await post({ ...valid, message: 'This one should fail because SMTP is down.' });
check('SMTP failure returns error (502)', r7.status === 502 && r7.body.ok === false);

await post({ ...valid, message: 'Rate limit probe message number eight.' });
const r9 = await post({ ...valid, message: 'Rate limit probe message number nine.' });
check('rate limit kicks in when the limit is exceeded', r9.status === 429);

api.kill();
console.log(`\n${pass} passed, ${fail} failed`);
if (fail) { console.log('\nServer log:\n' + log); process.exit(1); }
process.exit(0);
