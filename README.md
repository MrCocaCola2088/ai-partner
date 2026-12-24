# AI Partner

Marketing site for AI Partner, built with Next.js 15. Spanish is the default language. English is available at `/en/`. The header language menu can also translate the current page into other languages.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

Install dependencies:

```bash
npm install
```

Start the Next.js development server:

```bash
npm run dev
```

In development, open:

- Spanish: http://localhost:3000/es/
- English: http://localhost:3000/en/

`http://localhost:3000/` is not the homepage in development. Use `/es/` for Spanish.

## Preview the published site

This project is a static export. To open the same URLs as the published site:

```bash
npm run build
npm run preview
```

Then open:

- Spanish: http://127.0.0.1:3000/
- English: http://127.0.0.1:3000/en/

If preview says port 3000 is already in use, free it and start again:

```bash
fuser -k 3000/tcp
npm run preview
```

The clipboard warning from `serve` is harmless. The preview script now keeps the site on port 3000.

## Tests and checks

Install the Playwright browser once:

```bash
npx playwright install chromium
```

Build the site, then run the site Playwright tests. Playwright serves the static preview on port 3000:

```bash
npm run build
npm run test:e2e
```

`tests/site-navigation.spec.ts` crawls every sitemap route, checks internal links and hash targets, clicks header/footer/CTA navigation, and reports external links. Status codes such as 403 from bot protection are recorded instead of failing the suite.

Open the HTML report:

```bash
npm run test:e2e:report
```

## Playwright PoCs

Three QA proof-of-concept suites live under `tests/pocs/` and are not published with the marketing site:

- **Iframe** (`tests/pocs/iframe/`): `frameLocator`, nested frames, cross-frame assertions, `postMessage`, and keyboard focus.
- **Clock** (`tests/pocs/clock/`): deterministic `page.clock` coverage for trials, billing, scheduled reports, and timers.
- **Shadow DOM** (`tests/pocs/shadow-dom/`): open Shadow DOM and Web Components using `data-testid` selectors and `pages/dashboard.page.ts`.

These suites use standalone fixture HTML and do not need `npm run build`:

```bash
npm run test:pocs
```

See `tests/pocs/README.md` for the source repositories and file layout.

Other checks:

```bash
npm run lint
npm run build
```

## Environment variables

Copy `.env.example` to `.env.local` if you need to override the site URL, booking link, assessment form, or BOB/USD exchange rate. The defaults work for local development.

```bash
cp .env.example .env.local
```
