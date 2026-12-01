# Hyttimotors

Hades Design **Apollo** website project, initialised from the Hades Design Technical Starter v1.0.1.
Redesign concept for Hyttimotors Ky, Joensuu (original site: https://www.hyttimotors.com/).
Repository: https://github.com/samijturunen01/hyttimotors-demo – live demo:
https://samijturunen01.github.io/hyttimotors-demo/

## Start here

- `docs/PROJECT_STATUS.md` – current status, decisions and next steps
- `docs/CONTENT_SOURCES.md`, `docs/ASSET_PROVENANCE.md` – verified facts and asset rights
- `docs/REDESIGN_IMPROVEMENTS.md` (customer-facing, Finnish), `docs/CONVERSION_STRATEGY.md`,
  `docs/CONVERSION_MEASUREMENT.md`, `docs/IMAGE_REPLACEMENT_LIST.md`

Technical reference: `docs/TECHNICAL_ARCHITECTURE.md` and `docs/DEPLOYMENT.md`.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Type check + production build + prerendering |
| `npm run preview` | Serve the build like GitHub Pages |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Browser tests (Playwright, after `npm run build`) |
| `npm run check` / `npm run check:secrets` | Static checks of the build / secret scan |
| `npm run verify:deploy` | Deployment gate (also run by the deploy workflow) |
| `npm run validate` | Everything above in order |
| `npm run images` | Regenerate `public/images` from `source-assets/` (`images.config.mjs`) |
| `node scripts/brand-assets.mjs` | Regenerate logo SVG, favicon and share image |
