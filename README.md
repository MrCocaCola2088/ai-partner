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

### 1. Prerequisites

Install Node.js 20 or newer, then install project dependencies. Use `npm ci` in CI or a clean checkout; use `npm install` for local work:

```bash
npm ci
```

or:

```bash
npm install
```

Install the Playwright Chromium browser once:

```bash
npx playwright install chromium
```

On Linux, if Chromium fails to start because system libraries are missing:

```bash
npx playwright install --with-deps chromium
```

### 2. Playwright PoCs

Three QA proof-of-concept suites live under `tests/pocs/` and are not published with the marketing site:

- **Iframe** (`tests/pocs/iframe/`): `frameLocator`, nested frames, cross-frame assertions, `postMessage`, and keyboard focus.
- **Clock** (`tests/pocs/clock/`): deterministic `page.clock` coverage for trials, billing, scheduled reports, and timers.
- **Shadow DOM** (`tests/pocs/shadow-dom/`): open Shadow DOM and Web Components using `data-testid` selectors and `pages/dashboard.page.ts`.

These suites use standalone fixture HTML. They do not need `npm run build`. Playwright starts `scripts/serve-poc-fixtures.mjs` automatically and serves the fixtures at http://127.0.0.1:4173.

Run all three PoCs, including the extra scenario specs:

```bash
npm run test:pocs
```

Open the PoC HTML report:

```bash
npm run test:pocs:report
```

Run one suite or one spec file:

```bash
npx playwright test -c playwright.pocs.config.ts tests/pocs/iframe
npx playwright test -c playwright.pocs.config.ts tests/pocs/iframe/iframe.spec.ts
npx playwright test -c playwright.pocs.config.ts tests/pocs/iframe/iframe-scenario.spec.ts

npx playwright test -c playwright.pocs.config.ts tests/pocs/clock
npx playwright test -c playwright.pocs.config.ts tests/pocs/clock/clock.spec.ts
npx playwright test -c playwright.pocs.config.ts tests/pocs/clock/clock-scenario.spec.ts

npx playwright test -c playwright.pocs.config.ts tests/pocs/shadow-dom
npx playwright test -c playwright.pocs.config.ts tests/pocs/shadow-dom/shadow-dom.spec.ts
npx playwright test -c playwright.pocs.config.ts tests/pocs/shadow-dom/shadow-dom-scenario.spec.ts
```

See [tests/pocs/README.md](tests/pocs/README.md) for the source repositories and file layout.

### 3. Site E2E tests and navigation spec

Build the static site, then run the site Playwright tests. Playwright serves the published preview on port 3000:

```bash
npm run build
npm run test:e2e
```

`npm run test:e2e` includes the existing site specs and `tests/site-navigation.spec.ts`. That navigation spec crawls every sitemap route, checks internal links and hash targets, clicks header/footer/CTA navigation, and reports external links. Status codes such as 403 from bot protection are recorded instead of failing the suite.

Run only the hyperlink and navigation spec:

```bash
npm run build
npx playwright test tests/site-navigation.spec.ts
```

Open the site HTML report:

```bash
npm run test:e2e:report
```

If the preview cannot start because port 3000 is already in use:

```bash
fuser -k 3000/tcp
npm run test:e2e
```

### 4. Troubleshooting and CI notes

Lint the repository:

```bash
npm run lint
```

Rebuild the static export:

```bash
npm run build
```

GitHub Actions runs lint and build, then a Playwright job that installs Chromium with `--with-deps`, builds the site, runs `npm run test:e2e`, and runs `npm run test:pocs`.

The PoC fixtures stay in `tests/pocs/` and are not copied into `public/` or the GitHub Pages `out/` folder. After `npm run build`, confirm they were not published:

```bash
test ! -d out/pocs && test ! -d out/iframe && test ! -d out/clock && test ! -d out/shadow-dom
```

The Pages deploy workflow is unchanged and still uploads `out/` only.

## Environment variables

Copy `.env.example` to `.env.local` if you need to override the site URL, booking link, assessment form, or BOB/USD exchange rate. The defaults work for local development.

```bash
cp .env.example .env.local
```
