# Goraform Website

## Technologies

- React and TypeScript
- Vite and Tailwind CSS
- Lenis and GSAP for smooth scrolling and scroll animations
- Lucide React
- Node.js HTTP server with a Vercel-compatible contact API
- Nodemailer over SMTP
- ESLint and Prettier

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Installation

```sh
npm install
cp .env.example .env.local
```

Client variables use the `VITE_` prefix and are included in the browser bundle.
Never put secrets in `VITE_` variables.

## Development

Run the Vite frontend and API server in separate terminals:

```sh
npm run dev
npm run api:dev
```

The Vite development server proxies `/api` requests to the local Node server on
port `3001`. `PORT` can override the API server port.

## Contact form and email configuration

The contact form is intentionally disabled until the privacy policy URL and
approved consent text are provided. To enable it, set:

- `VITE_CONTACT_FORM_ENABLED=true`
- `VITE_PRIVACY_POLICY_URL` to a relative path or HTTP(S) URL
- `VITE_CONTACT_CONSENT_TEXT` to the approved consent wording

The `/api/contact` endpoint validates the request on the server and sends no
success response unless the SMTP server accepts the message. Configure these
server-only environment variables for both local/self-hosted deployments and
Vercel:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE` (`true` or `false`)
- `SMTP_USER` and `SMTP_PASSWORD` (optional as a pair when SMTP has no auth)
- `CONTACT_EMAIL_TO`
- `CONTACT_EMAIL_FROM`

The form includes a hidden honeypot field; submissions that fill it are
rejected by the API before sending email. This only catches basic automated
spam and is not a rate limit. Configure a separate server-side rate limit
appropriate to the hosting environment before exposing the form publicly.

For Rackhost, the documented SMTP endpoint is `smtp.rackhost.hu` on port `465`
with `SMTP_SECURE=true`. Use the full mailbox address for `SMTP_USER` and an
authorized sender for `CONTACT_EMAIL_FROM`. For port `587`, set
`SMTP_SECURE=false`; the connection must support STARTTLS. The contact email
includes both a formatted HTML version and a plain-text version, with replies
directed to the visitor's address.

If SMTP is absent, invalid, or rejects the message, the endpoint returns an
explicit error. Configure server-side values in the hosting environment; do
not commit credentials or add them to `VITE_` variables. Update the Vercel
environment variables and redeploy after changing client-side `VITE_` values.

The standalone Node server serves the built Vite site and the same contact API:

```sh
npm run build
npm start
```

Set `PORT` in the hosting environment if the default port `3001` is not
available. On Vercel, `api/contact.ts` exposes the same handler as a serverless
function.

## Search indexing

The canonical site URL is `https://goraform.hu`. The production build creates
page-specific HTML metadata for the home, manufacturing, and references pages,
plus a noindex 404 page. `public/robots.txt` and `public/sitemap.xml` advertise
those URLs. Update the SEO metadata in `src/lib/seo.ts` and the sitemap together
when pages or the canonical domain change.

The site renders its page content with JavaScript, which Google must execute to
index the content. Both subpages currently include placeholder text; replace it
with approved content for useful search results. After deploying to the
canonical domain, verify it in Google Search Console and submit
`https://goraform.hu/sitemap.xml`. Indexing and ranking are not guaranteed.

The `/adatkezeles` privacy page is noindex and has outstanding legal details.
Complete and review those details with qualified counsel before enabling the
contact form in production.

## Cookie consent and analytics

The banner records the visitor's analytics choice and its timestamp in local
storage for 180 days. Visitors can change it using the footer's cookie settings
button. A previously dismissed informational notice does not count as consent.

Google Analytics is disabled unless `VITE_GOOGLE_ANALYTICS_ID` is set to a valid
GA4 measurement ID and the visitor accepts analytics. The Google tag loads
only after consent; rejecting or withdrawing consent disables measurement and
removes this integration's analytics cookies. A change to the measurement ID
requires a new choice. Do not insert an independent Google tag or other tracking
scripts outside this consent gate. Marketing storage is not enabled.

Before deploying analytics, verify the Google account's retention and transfer
settings and obtain legal review of the privacy policy. Configure the public
measurement ID in the hosting environment and redeploy.

## Validation and production build

```sh
npm run typecheck
npm run lint
npm run format:check
npm run test:contact
npm run build
npm run test:seo
```

## Project structure

```text
api/
  contact.ts
server/
  contact-handler.ts
  contact-validation.ts
  index.ts
src/
  assets/
  components/
    layout/
    sections/
    ui/
  hooks/
  lib/
  pages/
  styles/
  types/
```

The supplied Mattone and Open Sauce Sans font files include their SIL Open Font
License texts in `src/assets/fonts/`.
