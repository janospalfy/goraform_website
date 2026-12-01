# Goraform Website

Responsive React website for Goraform, implemented from the selected Website
frames in the connected Figma file. The landing page uses the selected desktop
frame and its mobile layout; `/gyartas` follows the supplied manufacturing
subpage frame. `/referenciak` follows that subpage structure and deliberately
retains the placeholder heading and copy from Figma until approved content is
available.

## Technologies

- React and TypeScript
- Vite and Tailwind CSS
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

## Validation and production build

```sh
npm run typecheck
npm run lint
npm run format:check
npm run test:contact
npm run build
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
