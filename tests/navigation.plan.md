# AI Partner navigation test plan

## Application overview

AI Partner is a bilingual marketing site (Spanish and English). The published site serves Spanish at the root and English under `/en`.

Local preview of those published URLs:

```bash
npm install
npm run build
npm run preview
```

Open http://127.0.0.1:3000.

`npm run dev` is the Next.js dev server. In that mode Spanish pages are only at `/es` and English pages at `/en`. `http://127.0.0.1:3000/` is not the homepage until the static build is served.

Desktop header tabs (viewport at least 1280px wide):

| Tab | Spanish target | English target |
|---|---|---|
| How it works | `/#proceso` | `/en/#proceso` |
| Plans | `/precios` | `/en/precios` |
| Industries | `/#rubros` | `/en/#rubros` |
| Blog | `/blog` | `/en/blog` |
| Diagnosis | `/diagnostico` | `/en/diagnostico` |
| ES / EN | the other locale home | the other locale home |

The WhatsApp demo button leaves the site. It is not part of this plan.

Homepage sections used by the hash tabs: `proceso`, `rubros`.

The footer also links to the eight industry pages, `/tecnologias`, `/blog`, `/diagnostico`, and the privacy policy (`/privacidad` in Spanish, `/en/privacy` in English).

## Scenario: navigation tabs return HTTP 200

**Spec:** `tests/navigation.spec.ts`

1. Open `/` at desktop width.
2. Read every link in the header navigation.
3. Request each same-origin path and expect HTTP 200.
4. When a tab has a hash, open that URL and expect the matching section to be on the page.
5. Repeat from `/en/`.
6. Request the ES and EN locale tabs and expect HTTP 200.

Run:

```bash
npm run test:e2e
```

The HTML report is written to `playwright-report/index.html`. Open it with `npm run test:e2e:report`.
