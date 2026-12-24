# Playwright proof-of-concept suites

These suites were adapted from three public HumanEvolution Playwright PoCs and kept outside the Next.js `app/` and `public/` trees so GitHub Pages does not publish the demo HTML.

| Suite | Source | What it covers |
|---|---|---|
| Iframe | [playwright-iframe-poc](https://github.com/MrCocaCola2088/playwright-iframe-poc) | `frameLocator`, nested frames, content isolation, `postMessage`, keyboard focus, Page Objects, MCP navigation context |
| Clock | [playwright-clock-poc](https://github.com/MrCocaCola2088/playwright-clock-poc) | `page.clock` `install` / `setFixedTime` / `fastForward` for trials, billing, scheduled reports, and countdowns |
| Shadow DOM | [playwright-shadow-dom-poc](https://github.com/MrCocaCola2088/playwright-shadow-dom-poc) | Open Shadow DOM piercing with `data-testid` selectors and `pages/dashboard.page.ts` |

Each suite has standalone fixture HTML, the adapted original spec, and one extra scenario spec.

## Run

```bash
npx playwright install chromium
npm run test:pocs
```

Open the PoC HTML report:

```bash
npm run test:pocs:report
```

The fixture server listens on `http://127.0.0.1:4173` and does not require a Next.js build.

## Layout

- `iframe/iframe.spec.ts` and `iframe/iframe-scenario.spec.ts`
- `clock/clock.spec.ts` and `clock/clock-scenario.spec.ts`
- `shadow-dom/shadow-dom.spec.ts` and `shadow-dom/shadow-dom-scenario.spec.ts`

Site navigation coverage for the marketing pages lives in `tests/site-navigation.spec.ts` and runs with `npm run test:e2e` after `npm run build`.
