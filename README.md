# Goraform Website

Responsive React website for Goraform, implemented from the selected Website
frames in the connected Figma file. The landing page uses the selected desktop
frame and its mobile layout; `/gyartas` and `/referenciak` share the supplied
subpage template (Figma node `548:4287`). `/referenciak` deliberately
retains the placeholder heading and copy from Figma until approved content is
available.

The header stays at the top while scrolling. The full navigation is shown from
1320px; narrower viewports use the scrollable mobile menu. Content cards grow
with their text instead of clipping it to the Figma frame height.
The header is transparent at the top and becomes compact with a subtly translucent,
blurred background after scrolling (80px on desktop, 72px below 1320px). A fixed-height spacer
preserves the page layout during this change.
Section links keep their hover styling while their section is active, including
when scrolling manually.
Cross-page section links scroll to their target after React mounts and fonts
settle. The decorative building stays anchored to the hero bottom and moves
further into view on smaller screens.
Below 1320px the building uses the faded mobile treatment. The teal background
ends with the hero rather than a fixed-height layer, avoiding an empty strip
below the image.
From 1320px the hero subtitle returns to its original position beside the heading;
below that it stays directly beneath the heading.
Accordion groups start closed, following Figma node `487:3237` on the landing
page. Only one item per group can be open; opening and closing animate, with
hover and keyboard-focus feedback. Reduced-motion preferences are respected.
The card background uses nine-slice scaling of the existing SVG so its cut
corner stays fixed during expansion.
Accordion icons align with the title's lower edge; descriptions retain their
own spacing below the trigger at every breakpoint.
Closed items use the plus icon; open items use the Figma down-left arrow at every
viewport size.
The card's top edge and trigger stay in place while its description expands
downward, including the first card in the two-column landing layout.
The icon occupies a fixed grid track so toggling cannot rewrap the title.
Only the content row height animates; closed content becomes hidden after the
collapse finishes.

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
