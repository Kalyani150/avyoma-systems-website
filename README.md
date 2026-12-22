# Avyoma Systems — Corporate Website

A responsive corporate website for **Avyoma Systems Private Limited** and its product **BOSS (Business Operating System)** — built for MSMEs in Defence, Aerospace and Manufacturing.

Company details, founder, vision, mission and the 15 BOSS modules come from the official BOSS brochure. Edit them in `src/data/company.js` and `src/pages/BossOverview.jsx`.

- **Frontend:** React 19 + Vite + React Router (multi-page routing, SEO titles/descriptions per page)
- **Backend:** Node.js + Express + Nodemailer (real SMTP email delivery for the contact form)
- **Security:** credentials only in `.env`, Helmet security headers + CSP, rate limiting, honeypot + timing spam checks, header-injection protection, HTML-escaped email content, server-side validation, duplicate-submission protection

## Pages

| Route | Page |
|---|---|
| `/` | Home: Avyoma presents BOSS logo showcase, introduction banner, and short About / Products / Contact summaries |
| `/about` | About Avyoma, Mission & Vision, Meet the Founder, Industries We Serve, Our Approach, Our Technology, Commitment, Why Us |
| `/products` | Product showcase (BOSS card → Explore BOSS) |
| `/products/boss` | BOSS overview: intro, What/Why, Key Features, 15 Modules, How It Works, Benefits, How BOSS Helps, Demo CTA |
| `/contact` | Contact form + company details. `/contact?inquiry=boss-demo` preselects **BOSS Demo Request** |

## Run locally

Requires **Node.js 18+**.

```bash
npm install
cp .env.example .env      # then fill in your SMTP and company details
npm run dev               # site: http://localhost:5173   API: http://localhost:5000
```

Production build:

```bash
npm run build
npm start                 # serves the built site + API on http://localhost:5000
```

## Configure email delivery

Step-by-step guide for Gmail, Zoho and Microsoft 365: **[EMAIL-SETUP.md](EMAIL-SETUP.md)**. Verify with `npm run check:email`.

Edit `.env` (never commit it):

```env
SMTP_HOST=smtp.gmail.com          # or smtp.office365.com, smtp.zoho.in, smtp.sendgrid.net …
SMTP_PORT=587
SMTP_SECURE=false                 # true for port 465
SMTP_USER=your-account@domain.com
SMTP_PASS=your-app-password       # use an app password / API key, not your login password
MAIL_FROM="Avyoma Systems Website <no-reply@your-domain.com>"
CONTACT_RECIPIENT=inbox@your-domain.com   # replace with the official business email
```

On startup the server logs whether SMTP is configured and verifies the connection.
`GET /api/health` reports `email: configured | not-configured`.

Each submission is sent to `CONTACT_RECIPIENT` with **Reply-To set to the visitor**, so you can reply directly.
Set `SEND_AUTO_REPLY=true` to also send the visitor an acknowledgement.

## Configure company details

Official contact details from the brochure are built in (`src/data/company.js`). Values in `.env` override them; business hours and social links are hidden until you add them:

```env
VITE_COMPANY_EMAIL=
VITE_COMPANY_PHONE=
VITE_COMPANY_ADDRESS=
VITE_BUSINESS_HOURS=
VITE_LINKEDIN_URL=
VITE_X_URL=
VITE_FACEBOOK_URL=
VITE_INSTAGRAM_URL=
VITE_YOUTUBE_URL=
VITE_SITE_URL=https://www.avyomasystems.com
```

`VITE_*` values are built into the frontend, so **rebuild** (`npm run build`) after changing them.
Only `VITE_*` values reach the browser; SMTP credentials stay on the server.

## Adding products

Add an entry to `src/data/products.js`. It appears automatically on the Products page and in the footer.

## Tests

```bash
npm run test:email
```

Starts a local SMTP server, submits the form through the API and checks: delivery to the recipient,
Reply-To, HTML escaping, duplicate blocking, validation errors, honeypot and too-fast spam filtering,
header-injection protection, SMTP-failure error response and rate limiting.

## Project structure

```
server/            Express API (index.js), Nodemailer (mailer.js), validation & spam checks
src/
  components/      Navbar, Footer, Logo/BOSS mark, UI blocks, SVG illustrations, social icons
  pages/           Home, About, Products, BossOverview, Contact, NotFound
  config/site.js   Navigation, inquiry types, env-driven company details
  data/products.js Product catalogue
  hooks/           Page meta (SEO) and scroll-reveal animations
  styles/          Design tokens + global styles (brand palette)
scripts/           test-email.js
```

## Deployment notes

- Deploy as a single Node app (`npm run build && npm start`) on Render, Railway, a VPS, etc.
- Set the same environment variables on the host, and set `ALLOWED_ORIGINS` to your real domain.
- Put the app behind HTTPS.
- The BOSS overview is a marketing page only. It contains no application dashboards or internal data.

## Animations

All motion uses one small engine with no extra libraries: `src/lib/motion.js` (run on every route by `src/hooks/useReveal.js`), plus the **MOTION SYSTEM** block at the end of `src/styles/global.css`.

- **Timing:** shared tokens in that CSS block (`--ease-out`, `--ease-soft`, `--dur-in`, `--dur-hover`). Change them there to retune the whole site.
- **Classes you can add to any element:**
  - `reveal` fades up as it scrolls into view.
  - `reveal reveal--left` / `reveal reveal--right` slide in from the side; `reveal reveal--zoom` scales in.
  - `data-parallax="0.1"` adds gentle parallax.
- **Headings:** `<Split text="..." />` (word by word) or `<Split by="char" />` (letter by letter), from `src/components/Motion.jsx`.
- **Numbers:** `<CountUp value={15} suffix="+" />` counts up when visible.
- **Page transitions:** `src/components/PageTransition.jsx`. Clicking a link to another page sweeps a navy curtain with the Avyoma logo over the screen, then lifts it. Links to sections on the same page scroll normally. The curtain's look is the `html::after` rule in `global.css`.
- **Scroll progress:** the thin blue bar under the menu (`.scroll-progress`).
- **Reduced motion:** if a visitor has reduced motion turned on, everything appears instantly with no movement.
