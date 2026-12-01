# PROJECT STATUS – Hyttimotors

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Hyttimotors Ky (Y-tunnus 0910927-2), Joensuu – outboard and snowmobile workshop |
| Original website | https://www.hyttimotors.com/index.php |
| Package | Apollo (multi-page) – brief: `C:\VERKKOSIVUT\Apollo prompt.txt` + `C:\VERKKOSIVUT\Prompt.md` |
| Languages | fi |
| Mode | demo (noindex, mock form, "Konseptidemo" in the footer only) |
| Repository | https://github.com/samijturunen01/hyttimotors-demo |
| Live demo | https://samijturunen01.github.io/hyttimotors-demo/ |
| Starter | Hades Design Technical Starter v1.0.1 (`package.json → hadesStarter`), initialised 2026-12-01; 1.1.0 changes backported 2026-12-01 (see below) |

## Project-specific requirements and user instructions

- Build the Apollo package for www.hyttimotors.com (Apollo prompt). Ignore the example URL in the
  Master Prompt.
- Resume with `C:\VERKKOSIVUT\Resume.md`; never re-initialise from the starter; never modify
  `C:\VERKKOSIVUT\Starter` from this project.
- No other project-specific instructions have been given.

## Conversion strategy

Primary goal: a qualified service request – a call or the "huoltopyyntö" form with the machine's make,
model and year. Secondary: parts and item-for-sale inquiries (pre-filled form), ECU programming by post,
directions. Details: docs/CONVERSION_STRATEGY.md, docs/CONVERSION_MEASUREMENT.md; customer-facing
audit (Finnish): docs/REDESIGN_IMPROVEMENTS.md.

## Creative direction – "Sytytys" (ignition)

- Built around the authentic logo: red bow-tie ribbon (#BF1400 "ignition"), white extended lettering,
  a spark plug with a spark. Dark "oil" (#111214) sections alternate with warm "paper" (#F2F0EB);
  accents "spark" #FF6A4D and "ember" #FFD08A on dark (tokens in `src/styles/index.css`).
- Type: Archivo variable (extended widths for display, `font-stretch`) + IBM Plex Mono for part
  numbers, prices and labels. Diagonal photo cuts (`cut-left/right`), "wing-mark" bullet from the logo,
  ruler-tick divider above the footer.
- Signature intro (homepage, every fresh load/refresh, CSS-only, never after in-app navigation, off
  with reduced motion): the spark plug fires, the ribbon spreads, the wordmark ignites (~2 s). H1 and
  CTAs are visible from the first paint. The small header logo stays hidden while the big hero logo is
  on screen.
- Motion: calm GSAP scroll reveals for below-the-fold content only (`src/hooks/useReveal.ts`).

## Site structure

`/` · `/palvelut` · `/palvelut/peramoottorit` · `/palvelut/moottorikelkat` ·
`/palvelut/iskunvaimentimet` · `/palvelut/ecu-avainohjelmointi` · `/varaosat` · `/myytavat` ·
`/yritys` · `/yhteystiedot` (#huoltopyynto) · custom 404. Content data: `src/data/` (company, services
+ FAQ, gallery + stock credit, 34 listings), routes/SEO: `src/routes.ts`, form: `src/forms.ts`.

## Current phase

Phase 13–14 – deployment and handover. The website is complete.

## Completed

- Research, strategy, all pages, logo recreation (SVG) and intro, inquiry form (one form, topic shows
  the right extra field, `?aihe=` / `?tuote=` pre-fill), filterable items-for-sale catalogue, ECM chart
  from the workshop's own diagnostics photo, lightbox galleries, FAQ, click-to-load Google Map +
  directions, structured data (LocalBusiness + opening hours, Service, FAQ, breadcrumbs).
- Session 2 (2026-12-01): committed the work, fixed failing browser tests (radio chips, `<dl>`
  structure, scroll margin, ScrollTrigger refresh cancelling same-page smooth scroll), visual
  refinements (service-index alignment, full gallery rows, date stamps trimmed), replaced the stock
  photo whose licence could not be verified, wrote all docs and site-specific tests.

## Remaining

- Nothing required for the demo. Production items: see "Production readiness" below.
- Optional: compare the SVG logo once more against the original banner at large size; fresh photos
  (docs/IMAGE_REPLACEMENT_LIST.md).

## Design decisions

- Service prices only where published (shocks from 50 €/kpl, ECU 80 € + key + postage).
- BRP presented as "dealer 1987–2022 + parts stock" (the original site is contradictory).
- Phone required, email optional in the form (a workshop calls back); no response-time promises.
- No Google reviews section: the profile and reviews were not verified (Master Prompt §6).
- Stock photo: one illustrative photo only, labelled "Kuvituskuva" with credit.

## Starter changes backported (owner request 2026-12-01)

Starter 1.1.0 (`C:VERKKOSIVUTStarterCHANGELOG.md`) was released with the fix found here. Backported
files are identical to the starter's:

1. `src/core/routing/scroll-plan.ts` (+ unit test) and `ScrollManager.tsx`: ScrollTrigger is refreshed
   only after a page change – `ScrollTrigger.refresh()` cancelled the smooth scroll to the top when
   the logo was clicked on the home page.
2. Pointer cursor (Master Prompt §15 "Mandatory Pointer Cursor for Interactive Elements"): the base
   style in `src/styles/index.css` + `tests/starter/cursor.spec.ts`. Before it, every `<button>`
   (gallery and product-image zoom, catalogue filters, mobile menu, map, lightbox controls, form
   submit) and the FAQ / "Sopii malleihin" toggles showed the default arrow; links were fine.
   `tests/site` also checks the lightbox controls while the viewer is open.

`package.json → hadesStarter` stays 1.0.1 (the version the project was created from).

Still a project-only change: `playwright.config.ts` desktop timeout 90 s, because this project's
`tests/starter/responsive.spec.ts` (starter 1.0.1) visits 10 pages × 5 widths in one test (38–47 s
locally and live; 9.7 s in GitHub Actions). Starter 1.2.0 (2026-12-01) solves this with one test
per width and a limit scaled with the page count; it was **not** backported here (owner request
covered the starter only). Backport steps: starter `CHANGELOG.md` → 1.2.0.

## Known issues

- None open. Photos are from around 2008 and modest in resolution (authentic; kept deliberately).

## Asset permissions

Company logo, photos and product photos: authorised by Master Prompt §8 (docs/ASSET_PROVENANCE.md).
Stock: `kelkat-inarijarvi` – Manfred Werner, CC BY-SA 3.0 (Wikimedia Commons), credited. The earlier
"Tony Webster CC BY 2.0" photo was removed (licence unverifiable – the Flickr original is "All rights
reserved") and is not in the Git history.

## Testing status (2026-12-01)

- `npm run validate` exit 0: lint and typecheck clean; `npm test` 73 unit tests (13 files, incl. the
  backported scroll-plan tests).
- `npm run build` + `npm run check` + `npm run check:secrets`: clean (10 routes + 404, 20 HTML files,
  demo noindex). `verify:deploy`: OK to publish.
- Playwright: 121 passed, 1 skipped – starter suite (desktop, mobile, production-preview, incl. the
  backported `cursor.spec.ts`) + `tests/site/hyttimotors.spec.ts` (axe WCAG 2.2 AA on every page, no
  overflow at 360–1440 px, routing, forms, privacy, pointer cursor).
- Manual: screenshots of every page at 1440 px and key pages at 390 px; intro filmstrip checked.

## Deployment status

- 2026-12-01: repository `samijturunen01/hyttimotors-demo` created (public), Pages source GitHub
  Actions, repository variable `DEPLOY_ENABLED=true` (this repository only). First push: CI ✓,
  "Deploy to GitHub Pages" ✓ (build + verify:deploy + tests + deploy).
- Live check: home and nested routes 200, unknown URL 404 page, `noindex, nofollow` on pages,
  `LIVE_URL=https://samijturunen01.github.io npx playwright test --project=desktop --project=mobile`
  → 113 passed, 1 skipped.
- 2026-12-01 (owner authorisation): pushed the starter 1.1.0 backport (`5c97eee` scroll plan,
  `ce7c378` pointer cursor). CI ✓ and "Deploy to GitHub Pages" ✓ (build + deploy jobs, head
  `ce7c378`). Live check: the published `index.html` references the same hashed assets as the
  local build, and `assets/index-OhwFVTzP.js` is byte-identical to it (contains the minified scroll plan,
  `refreshScrollTriggers: !samePage` in the source – ScrollTrigger refresh only after a page change); the live CSS contains the `:where(…)` pointer /
  not-allowed rules. `LIVE_URL=https://samijturunen01.github.io npx playwright test
  --project=desktop --project=mobile` → **117 passed, 1 skipped** (incl. both cursor tests, the
  lightbox-controls check and "the home link on the home page returns to the top", desktop and
  mobile).
- The company's own website, domain and DNS were not touched.

## Next recommended action

Verify the live demo after each push (`LIVE_URL=https://samijturunen01.github.io npx playwright test
--project=desktop`). For production: owner confirmations in docs/CONTENT_SOURCES.md, then
docs/DEPLOYMENT.md "Production transition".

## Production readiness (if the customer buys)

Owner confirmations (docs/CONTENT_SOURCES.md) · domain + DNS by the domain owner · HTTPS · Google Apps
Script form delivery + reCAPTCHA (`apps-script/`) · privacy notice · analytics with consent
(docs/CONVERSION_MEASUREMENT.md) · production SEO (mode `production`, sitemap, canonical) · Google
Business Profile link / reviews · optional fresh photos.
