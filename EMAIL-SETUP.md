# Send website messages to the company email

When a visitor clicks **Send Message**, the website server emails the message to the
address in `CONTACT_RECIPIENT`. You only need to fill in the `.env` file once.

> Never share the email password in chat or put it in any other file. It goes **only** in `.env`.

## Step 1 — Open `.env`

In the project folder, copy `.env.example` to `.env` (if you haven't already) and open it.

## Step 2 — Fill in your provider's settings

`.env.example` is already pre-filled for **Google Workspace / Gmail** — you only need to add the email address, app password and receiving inbox.

Pick the block that matches the email service your company uses.
Replace `info@yourcompany.com` with the real company address.

### Google Workspace / Gmail
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=info@yourcompany.com
SMTP_PASS=xxxx xxxx xxxx xxxx
MAIL_FROM="Avyoma Systems Website <info@yourcompany.com>"
CONTACT_RECIPIENT=info@yourcompany.com
```
`SMTP_PASS` must be an **App Password**, not the normal password:
Google Account → Security → turn on **2-Step Verification** → **App passwords** → create one named "Website" → copy the 16 characters.

### Zoho Mail (India accounts)
```env
SMTP_HOST=smtp.zoho.in
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@yourcompany.com
SMTP_PASS=your-zoho-app-password
MAIL_FROM="Avyoma Systems Website <info@yourcompany.com>"
CONTACT_RECIPIENT=info@yourcompany.com
```
Create an app password: Zoho Accounts → Security → **App Passwords**.
(Non-India Zoho accounts use `smtp.zoho.com`.)

### Microsoft 365 / Outlook
```env
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=info@yourcompany.com
SMTP_PASS=your-password-or-app-password
MAIL_FROM="Avyoma Systems Website <info@yourcompany.com>"
CONTACT_RECIPIENT=info@yourcompany.com
```
Your IT admin may need to enable **Authenticated SMTP** for this mailbox in the Microsoft 365 admin center.

**Tip:** the sending account (`SMTP_USER`) and the receiving inbox (`CONTACT_RECIPIENT`) can be
different, e.g. send from `no-reply@…` and deliver to `info@…` or `sales@…`.
To deliver to several people, separate addresses with commas:
`CONTACT_RECIPIENT=info@yourcompany.com,sales@yourcompany.com`

## Step 3 — Test it

```bash
npm install          # first time only
npm run check:email
```
You should see `✔ Login to the email server worked` and `✔ Test email sent`.
Then check the company inbox (and spam folder) for **"Test message from the website contact form"**.

## Step 4 — Run the website

```bash
npm run dev
```
Open http://localhost:5173/contact, send a message, and it arrives in the company inbox.
Clicking **Reply** in the email answers the visitor directly.

## If something goes wrong

| Message | Fix |
|---|---|
| `Email is not set up yet` | A value in `.env` is still empty or a placeholder. |
| `Invalid login` / `535` | Wrong user or password. Use an **app password**. |
| `Connection timeout` | Check `SMTP_HOST` / `SMTP_PORT`; some office networks block port 587/465. |
| Test sent but not received | Check spam; set `MAIL_FROM` to the same address as `SMTP_USER`. |

## Note about the online preview
The claude.ai preview link is only a design preview and cannot send emails.
Real sending works when the website runs from this project (locally or on a hosting server).
