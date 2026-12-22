import 'dotenv/config';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { validateContact, spamCheck } from './validation.js';
import { sendContactEmail, mailConfigStatus, getTransporter } from './mailer.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 5000);
const isProd = process.env.NODE_ENV === 'production';
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        fontSrc: ["'self'"],
        imgSrc: ["'self'", 'data:'],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'"],
      },
    },
  })
);
app.use(express.json({ limit: '20kb' }));

// Reject cross-site form posts from origins we don't serve.
function sameOrigin(req, res, next) {
  const origin = req.get('origin');
  if (!origin || !allowedOrigins.length || allowedOrigins.includes(origin)) return next();
  return res.status(403).json({ ok: false, message: 'Request origin not allowed.' });
}

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.CONTACT_RATE_LIMIT || 5),
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, message: 'Too many messages sent from this network. Please try again in a few minutes.' },
});

// Server-side duplicate protection: identical submissions within 10 minutes are ignored.
const recent = new Map();
const DUP_WINDOW = 10 * 60 * 1000;
function isDuplicate(d) {
  const now = Date.now();
  for (const [k, t] of recent) if (now - t > DUP_WINDOW) recent.delete(k);
  const key = crypto.createHash('sha256').update(`${d.email}|${d.subject}|${d.message}`).digest('hex');
  if (recent.has(key)) return true;
  recent.set(key, now);
  return false;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, email: mailConfigStatus().ready ? 'configured' : 'not-configured' });
});

app.post('/api/contact', sameOrigin, contactLimiter, async (req, res) => {
  const spam = spamCheck(req.body);
  if (spam) {
    console.warn(`[contact] blocked submission (${spam}) from ${req.ip}`);
    // Respond like a success so bots learn nothing; nothing is sent.
    return res.json({ ok: true, message: 'Thank you! Our team will get back to you shortly.' });
  }

  const { data, errors } = validateContact(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, message: 'Please correct the highlighted fields.', errors });
  }

  const cfg = mailConfigStatus();
  if (!cfg.ready) {
    console.error(`[contact] email not configured — missing: ${cfg.missing.join(', ')}`);
    return res.status(503).json({ ok: false, message: 'Our messaging service is temporarily unavailable. Please try again later.' });
  }

  if (isDuplicate(data)) {
    return res.json({ ok: true, duplicate: true, message: 'We already received this message — our team will get back to you shortly.' });
  }

  try {
    const info = await sendContactEmail(data);
    console.log(`[contact] delivered ${data.inquiryType} inquiry (messageId ${info.messageId})`);
    return res.json({ ok: true, message: 'Thank you! Our team will get back to you shortly.' });
  } catch (err) {
    // Allow a retry after a failure.
    recent.delete(crypto.createHash('sha256').update(`${data.email}|${data.subject}|${data.message}`).digest('hex'));
    console.error('[contact] send failed:', err.code || '', err.message);
    return res.status(502).json({ ok: false, message: 'We could not send your message right now. Please try again shortly.' });
  }
});

app.use('/api', (_req, res) => res.status(404).json({ ok: false, message: 'Not found' }));

// Production: serve the built React app and let the client router handle paths.
if (isProd) {
  const dist = path.join(__dirname, '..', 'dist');
  app.use(express.static(dist, { maxAge: '7d', index: false }));
  app.get(/.*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

// Malformed JSON etc.
app.use((err, _req, res, _next) => {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error('[server] error:', err);
  res.status(status).json({ ok: false, message: status === 413 ? 'Request too large.' : 'Invalid request.' });
});

app.listen(PORT, async () => {
  console.log(`[server] API running on http://localhost:${PORT}${isProd ? ' (serving built site)' : ''}`);
  const cfg = mailConfigStatus();
  if (!cfg.ready) {
    console.warn(`[mail] SMTP not configured yet — set ${cfg.missing.join(', ')} in .env`);
  } else if (process.env.SMTP_VERIFY_ON_START !== 'false') {
    getTransporter().verify().then(
      () => console.log('[mail] SMTP connection verified'),
      (e) => console.warn('[mail] SMTP verification failed:', e.message)
    );
  }
});
