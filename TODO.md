# Mirabilia Production Readiness TODO

Track record of remaining production launch and polish items. Work through items one by one and update status as completed.

- [ ] **1. Tool Runners & Catalog Honesty (`P1`)** — Audit `runner` mappings in `src/pages/ToolWorkbenchPage.jsx` and `src/data/toolsCatalog.js`: implement real client-side behavior or replace/refine mislabeled runners (including replacing the mock FNV-1a `QrGeneratorRunner` with a real QR encoder), and align displayed tool counts and descriptions with what actually ships.
- [ ] **2. Fonts & Offline / Zero-Network Claims (`P1`)** — Self-host active Sandhya font families (`Rye`, `Alfa Slab One`, `Teko`, `Hanken Grotesk`, `JetBrains Mono`), drop unused font families from `index.html`, and either add a service worker / PWA cache or align `"Works offline"` / zero-network copy with actual behavior.
- [x] **3. Open Graph PNG & Social Meta (`P2`)** — Exported `public/og-image.svg` to a `1200x630` `public/og-image.png`, updated `og:image` and `twitter:image` in `index.html`, and added `og:url`, `og:site_name`, `twitter:site`, and a canonical tag.
- [ ] **4. Sitemap, Robots & Host Routing Config (`P2`)** — Add `public/sitemap.xml`, include the `Sitemap:` line in `public/robots.txt`, and add deployment rewrite config (such as `vercel.json` if deploying to Vercel) alongside `public/_redirects`.
- [x] **5. PWA & Apple Touch Icons (`P2`)** — Generated `192x192` and `512x512` PNG icons (plus `512x512` `maskable`) and `180x180` `apple-touch-icon.png`, and wired them into `public/site.webmanifest` and `index.html`.
- [ ] **6. Performance, DOM & Splash Tuning (`P3`)** — Benchmark a fresh build (`vite build` + Lighthouse), check DOM node volume on `HomePage` and `CategorySections`, evaluate route lazy-loading (`React.lazy` + `Suspense`) and `SplashScreen` timing/session behavior, and re-measure after fixes.
- [ ] **7. Tests, Lint & CI (`P3`)** — Add a test runner and tests, enable lint rules in `biome.json` (and/or ESLint), and set up a `.github/workflows/` CI workflow running typecheck, lint, test, and build.
- [ ] **8. Security Headers, LICENSE, Engines & Lockfile Hygiene (`P4`)** — Tighten CSP directives in `public/_headers` where safe, add a `LICENSE` file, pin Node/Vite versions (`.nvmrc` / `package.json` `engines`), and clean up lockfiles and `pnpm-workspace.yaml`.
