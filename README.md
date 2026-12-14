# Goraform Website

## Technologies

- React and TypeScript
- Vite and Tailwind CSS
- Lenis and GSAP for smooth scrolling and scroll animations
- Lucide React
- Node.js HTTP server with a Vercel-compatible contact API
- Nodemailer over SMTP
- PHP and PHPMailer over SMTP for Rackhost shared hosting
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

## Temporary holding page

The standalone Hungarian holding page is in `maintenance/`. Build it with
`npm run build:maintenance`; only the contents of `maintenance/dist` are
needed for this page. Verify the output directory is empty before building,
as the build does not delete old files. Also verify the deployment target
contains no old application files before publishing it. The page uses a
`mailto:` link, not the contact API. Publishing the full site is a separate
deployment. Include the hidden `.htaccess` file: it redirects the other
Goraform domains to `goraform.com` and serves the holding page for all paths
except its own assets; other existing directories are denied.

## Contact form and email configuration

The contact form is displayed without client-side configuration. If email
delivery is not configured, submissions show an error and retain the entered
information.

The `/api/contact` endpoint validates the request on the server and sends no
success response unless the SMTP server accepts the message. For local
development, the standalone Node server, and the Vercel demo, configure these
server-only environment variables:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE` (`true` or `false`)
- `SMTP_USER` and `SMTP_PASSWORD` (optional as a pair when SMTP has no auth)
- `CONTACT_EMAIL_TO`
- `CONTACT_EMAIL_FROM`

The form includes a hidden honeypot field; submissions that fill it are
rejected by the API before sending email. This only catches basic automated
spam and is not a rate limit. The Rackhost PHP endpoint also has the rate
limit described below. The Node API does not: configure a separate server-side
rate limit before exposing the Node or Vercel version publicly.

The contact email includes both a formatted HTML version and a plain-text
version, with replies directed to the visitor's address.

If SMTP is absent, invalid, or rejects the message, the endpoint returns an
explicit error. Keep credentials server-side and out of version control.

The standalone Node server serves the built Vite site and the same contact API:

```sh
npm run build
npm start
```

Set `PORT` in the hosting environment if the default port `3001` is not
available.

### Rackhost shared hosting

The Rackhost deployment uses the PHP endpoint in `rackhost/public` and
PHPMailer, not the Node server. The Vercel demo and local development continue
using the Node API.

1. Confirm with Rackhost that the package supports PHP 8.2 or newer, the
   OpenSSL extension, Apache 2.4 `.htaccess` with `mod_rewrite`, `mod_dir`,
   `mod_env`, permission to override `Options` and `DirectorySlash`, and
   outbound SMTP. Confirm the domain's actual document root and a directory
   outside **all** publicly served document roots that PHP can read and write, including
   under any `open_basedir` restrictions. Do not assume a parent directory is
   private. If no such location or way to set `GORAFORM_PRIVATE_DIR` is
   available, ask Rackhost for a supported solution before deployment.
2. With PHP and Composer installed, prepare PHPMailer and the static build:

   ```sh
   composer install --working-dir=rackhost --no-dev --no-interaction --prefer-dist
   npm run build
   cp -R rackhost/public/. dist/
   ```

   Upload the **contents** of `dist` to the domain's document root, including
   its hidden `.htaccess` file. Do not upload the `rackhost` directory,
   Composer files, private configuration, or `vendor` into the document root.
   The build command clears `dist`, so repeat the copy after each build.

3. Upload `rackhost/vendor` into the confirmed private directory. Copy
   `rackhost/config.example.php` there as `config.php`, and set the mailbox
   credentials and recipient on the server.
   Restrict access to the private directory and files to the hosting account
   and PHP process; PHP must also be able to create and modify files there.
   Never commit or upload the populated config to a public directory or put
   credentials in `VITE_` variables.

4. Configure the absolute private directory path as `GORAFORM_PRIVATE_DIR` in
   the hosting environment. If Rackhost supports Apache `SetEnv` and passes it
   to PHP, add the following to the deployed `.htaccess`, replacing the
   placeholder with the confirmed absolute path (the path itself must not
   contain secrets):

   ```apache
   SetEnv GORAFORM_PRIVATE_DIR "/absolute/path/to/private/goraform"
   ```

   The private directory must contain `config.php` and `vendor/autoload.php`.
   If `GORAFORM_PRIVATE_DIR` is not set, the endpoint uses `goraform-private`
   inside the document root. A directory inside the document root is accepted
   only if it contains an `.htaccess` file with `Require all denied` (or
   `Deny from all`); otherwise the endpoint returns `email_not_configured`.
   Use this only when the hosting account cannot reach a directory above the
   document root, and verify that `/goraform-private/config.php` and
   `/goraform-private/vendor/autoload.php` return 403 or 404 over HTTP.
   The API cannot detect other sites' document roots. Verify all of them with the host.

5. Rackhost documents `smtp.rackhost.hu`, port `465` and SSL. Use the full
   mailbox address and password for `smtp_user` and `smtp_password`, an
   authorized sender address for `email_from`, and the receiving address for
   `email_to`. For port `587`, use `smtp_security` = `tls` (STARTTLS). Do not
   use the visitor's address as the sender.
6. The PHP endpoint permits five POST attempts per IP address in a rolling
   10-minute window, including invalid requests. It returns HTTP 429 with
   `Retry-After` when the limit is reached. It uses `REMOTE_ADDR`, not
   user-supplied forwarding headers: confirm with Rackhost that this is the
   real client address, especially behind a proxy, or unrelated visitors may
   share one limit. All PHP workers must share the same private directory and
   support file locking and atomic renames. The private
   `contact-rate-limit.json` contains IP addresses and attempt timestamps, not
   messages. Expired entries are removed
   on the next POST; if there is no further traffic they remain until then.
   Do not delete the lock file while requests are running. Storage failures
   make the endpoint return HTTP 503 rather than bypassing the limit. This
   limit does not stop distributed abuse; consider additional hosting-level
   protection and account for shared networks. Upgrading from the earlier
   keyed-hash format resets existing rate-limit counts once because they cannot
   be mapped to IP addresses. Complete the privacy policy,
   including this processing and retention, and obtain the required legal
   review. Disable PHP error display in production and use the hosting error
   log for diagnostics.
7. Test direct visits to `/gyartas`, `/adatkezeles`, `/en`,
   `/en/manufacturing`, `/en/privacy`, `/vi`, `/vi/san-xuat` and
   `/vi/bao-mat`, and verify an unknown URL returns
   HTTP 404. Submit the real form and confirm the message arrives with the
   visitor as Reply-To. Also verify the form shows an error when SMTP is
   unavailable. Verify that a sixth POST within 10 minutes returns HTTP 429,
   then test again after the window expires. Check that private files cannot be
   accessed over HTTP. PHP, Apache configuration, rate limiting, and actual
   Rackhost SMTP delivery must be verified on the chosen hosting package; they
   are not established by the local build.

Point `goraform.com`, `goraform.hu`, `goraform.eu`, `goraform.info`,
`goraform.net`, `goraform.org` and their `www.` variants to the same hosting
site and document root, and enable HTTPS certificates for all hostnames. The
included `.htaccess` redirects the other domains and all `www.` variants to
`https://goraform.com`, preserving the path and query string. Enable
HTTP-to-HTTPS redirection for each domain in Rackhost's hosting settings; the
`.htaccess` does not assume how Rackhost handles TLS behind a proxy. Verify
HTTPS certificates and redirects for every hostname, including page routes and
query strings, and verify that the primary domain does not redirect to itself.
Changing website DNS must not change existing mail records.

## Search indexing

The canonical site URL is `https://goraform.com`. The site is available in
Hungarian, English and Vietnamese; `/en` and `/en/manufacturing` are the English
home and manufacturing pages, and `/vi` and `/vi/san-xuat` are their Vietnamese
counterparts. On the root URL, the browser language selects the initial
language (Hungarian and Vietnamese browsers use their respective languages;
all others default to English), and
a manually selected language is remembered in the browser. The production build
creates page-specific metadata for the indexable home and manufacturing pages
in all three languages, plus noindex privacy and 404 pages. `public/robots.txt` and
`public/sitemap.xml` advertise the indexable URLs. The 1200×630 social preview
image is `public/social-preview.png`;
its public URL uses the canonical domain by default. The Vercel build sets
`SOCIAL_PREVIEW_ORIGIN` to the demo domain so its shared links use the image
hosted there. Update that setting if the demo domain changes. Update the SEO
metadata in `src/lib/seo.ts` and the sitemap together when pages or the
canonical domain change.

The site renders its page content with JavaScript, which Google must execute to
index the content. The manufacturing page currently includes placeholder text;
replace it with approved content for useful search results. Have qualified
counsel review the English and Vietnamese privacy and cookie notice translations
before publishing. After
deploying to the canonical domain, verify it in Google Search Console and submit
`https://goraform.com/sitemap.xml`. Indexing and ranking are not guaranteed.

The `/adatkezeles` privacy page is noindex and has outstanding legal details.
Complete and review those details with qualified counsel before using the
contact form in production.

## Cookie consent and analytics

The banner records the visitor's analytics choice and its timestamp in local
storage for 180 days. Visitors can change it using the footer's cookie settings
button. A previously dismissed informational notice does not count as consent.

Google Analytics is disabled unless `VITE_GOOGLE_ANALYTICS_ID` is set to a valid
GA4 measurement ID and the visitor accepts analytics. The Google tag loads
only after consent; rejecting or withdrawing consent disables measurement and
removes this integration's analytics cookies. Analytics cookies are configured
to expire after 365 days, but are also removed when the 180-day consent expires.
A change to the measurement ID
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

For the Rackhost endpoint, install its Composer dependencies as above and run
`npm run test:contact:php` with PHP 8.2+ available on `PATH`. Set `PHP_BINARY`
to a PHP executable to override it. The tests use a mailer stub for successful
messages and the installed PHPMailer for the SMTP-failure case; they do not
replace a live SMTP delivery test.

## Project structure

```text
api/
  contact.ts
rackhost/
  composer.json
  config.example.php
  public/
    api/contact.php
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

The supplied Mattone, Open Sauce Sans and Be Vietnam Pro font files include their SIL Open Font
License texts in `src/assets/fonts/`.
