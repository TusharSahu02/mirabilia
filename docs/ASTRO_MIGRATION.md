# Mirabilia — Astro Migration Plan

> **Document type:** Architecture decision, migration roadmap, and agent execution checklist  
> **Status:** Planned — migration not started  
> **Target architecture:** Astro (static output) + React islands + Cloudflare Pages  
> **Last updated:** 2026-12-18  
> **Source of truth:** This document tracks framework migration only. `TODO.md` tracks general production readiness; `TOOLS_TODO.md` tracks tool implementation.

---

## 1. Objective

Migrate Mirabilia from its current React + Vite single-page application to **Astro + React islands**, while preserving the existing product, visual design, tool implementations, browser-local processing model, and public URLs.

Mirabilia is a client-side utility collection. It does not need a backend for its current product model. Astro will generate static HTML at build time; the deployed site will remain a static website hosted on Cloudflare Pages.

### Desired outcome

- Every published tool has its own crawlable, pre-rendered HTML page.
- Every tool page has unique metadata and useful, tool-specific supporting content.
- Existing interactive tools continue to run in React in the browser.
- Existing public URLs continue to work without unnecessary redirects.
- Tool processing remains local to the user's browser wherever the tool supports it.
- The website shell and informational content do not require React hydration.
- Static build output deploys successfully to Cloudflare Pages.
- Existing tests, tool behavior, accessibility, responsive layouts, and visual identity are preserved.

### Non-goals

- Do not introduce a backend, database, server API, authentication system, or server-side user accounts as part of this migration.
- Do not rewrite tool logic merely to adopt Astro.
- Do not migrate every planned tool into the published catalog. Only existing, implemented, publishable tools should receive public pages.
- Do not redesign the product or change its visual identity during framework migration.
- Do not change URLs for cosmetic reasons.
- Do not add React to static content that does not need interactivity.

---

## 2. Architecture decision

### Decision: Astro + React integration + static output

| Responsibility | Technology | Notes |
| --- | --- | --- |
| Page generation and routing | Astro | File-based routes, generated at build time |
| Website layouts and static UI | Astro components | Header, footer, breadcrumbs, SEO content |
| Interactive tool interfaces | React | Existing React components reused as islands |
| Tool catalog and metadata | Existing JavaScript data, adapted as needed | One source of truth for published tool routes |
| Styling | Existing CSS | Preserve design tokens, fonts, and component styling |
| Browser processing | Browser APIs and existing utilities | No remote processing introduced by this migration |
| Hosting | Cloudflare Pages | Static output; no server adapter required |
| Package manager | pnpm | Preserve the repository's existing package-manager convention |

### Responsibility boundary

**Astro owns the website.**
- Route generation
- Shared page layouts
- Header and footer
- Navigation and breadcrumbs
- Static explanatory content
- SEO metadata and structured data
- Sitemap and robots integration

**React owns interactive tools.**
- Inputs, outputs, tabs, controls, previews
- File selection and browser APIs
- Live encoding, decoding, conversion, editing, and processing
- Interactive state and tool-specific behavior

**The browser owns local processing.**
- Keep files and user input in the browser wherever current tool behavior allows.
- Do not upload user files or input to a remote service.
- Do not add server dependencies for tasks that can remain browser-local.

### React island hydration

Use Astro's React integration and choose hydration directives deliberately:

- `client:load`: primary interactive tool when it should be ready immediately.
- `client:visible`: below-the-fold interactive widgets that can wait until visible.
- `client:idle`: non-critical enhancements that can wait for browser idle time.
- Avoid hydrating static content.
- Use `client:only="react"` only when a component genuinely cannot render on the server. Prefer server-renderable React islands when safe.

Do not wrap the entire application in one large React island.

---

## 3. Current repository baseline

The migration must begin from the actual repository state, not assumptions.

Known baseline from the codebase audit:

- Current application uses React 18, Vite 6, and React Router 6.
- The project has an existing tool catalog and dynamic tool workbench.
- Existing tool routes use the `/tool/:slug` pattern.
- Existing category routes use the `/category/:category` pattern.
- The application includes browser-local workspace preferences such as pinned/recent tools.
- The current SPA uses global document metadata, so individual client-side routes do not currently receive independently generated HTML metadata.
- The current sitemap does not yet provide a complete, catalog-driven sitemap of all published tool pages.
- Existing CSS, fonts, images, public assets, tool runners, utilities, and tests are migration assets. Reuse them where practical.

### Repository hygiene warning

At the time this plan was created, the working tree contained unrelated modified and untracked files, including ongoing HTML Encoder and page work.

**Agents must not discard, reset, overwrite, stash, or silently reformat those changes.** Inspect `git status` before every milestone and preserve all user work. Do not commit unless the user explicitly requests a commit.

### Baseline verification required before implementation

- [ ] Inspect current `package.json`, lockfile, scripts, and package manager.
- [ ] Inspect `src/data/toolsCatalog.js` and determine the exact set of currently published tools.
- [ ] Inspect `src/App.jsx`, `src/main.jsx`, routing, and tool workbench dispatch.
- [ ] Inspect all React Router imports and identify which are website navigation versus tool-internal behavior.
- [ ] Inspect `useMirabiliaWorkspace` and all browser-only APIs.
- [ ] Inspect global CSS, font loading, asset paths, CSP/security headers, redirects, and Cloudflare configuration.
- [ ] Run the current test, lint, typecheck, and production build commands.
- [ ] Record current route list and baseline build output.
- [ ] Record any pre-existing failures separately; do not attribute them to migration.

---

## 4. URL and content strategy

### Preserve existing URLs

Existing routes are public product URLs and should remain stable.

Examples:

- `/tool/base64`
- `/tool/url`
- `/tool/html-encoder`
- `/category/developer` (use the actual existing category slug)

Do not introduce a new `/tools/` prefix unless the user explicitly approves a URL migration. If a route genuinely must change, add a permanent redirect and verify canonical and sitemap consistency.

### Static route generation

Use Astro's static route generation (for example, `getStaticPaths()`) to create pages from the existing catalog.

Rules:
- Generate pages only for tools marked as published/available according to the repository's actual catalog model.
- Do not generate public pages for planned, placeholder, generic, mock, or unfinished tools.
- Fail clearly or warn during build if a published catalog entry has no page metadata or tool renderer.
- Avoid silently omitting a published tool.
- Ensure every generated route is unique.
- Ensure category pages only link to valid published tool pages.

### Tool page content model

Each tool should have a reusable metadata/content record. The exact schema should be designed after inspecting the current catalog; do not duplicate the catalog unnecessarily.

A tool page should support:

- Display name and slug
- Short, accurate description
- Category and breadcrumbs
- Tool runner/component mapping
- Page title and meta description
- Canonical URL
- Open Graph and Twitter metadata
- Introductory content
- How-to steps where relevant
- Examples or supported formats where useful
- FAQs only when they provide real answers
- Related tools
- Optional structured data when the page genuinely qualifies

Do not generate keyword-stuffed, duplicated, or fabricated SEO copy. Do not claim a tool supports features that are not implemented.

---

## 5. Target project structure

This is a target direction, not a requirement to move every file immediately. Adapt it to the existing repository and keep changes incremental.

```text
mirabilia/
├── public/
│   ├── fonts/
│   ├── images/
│   ├── robots.txt
│   ├── _headers
│   ├── _redirects
│   └── ...
├── src/
│   ├── components/
│   │   ├── astro/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   ├── Breadcrumbs.astro
│   │   │   ├── RelatedTools.astro
│   │   │   └── SEO.astro
│   │   └── react/
│   │       ├── Base64ToolRunner.jsx
│   │       ├── UrlToolRunner.jsx
│   │       ├── HtmlEncoderRunner.jsx
│   │       └── ...
│   ├── layouts/
│   │   └── MainLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── tool/
│   │   │   └── [slug].astro
│   │   ├── category/
│   │   │   └── [category].astro
│   │   ├── recent.astro
│   │   ├── favorites.astro
│   │   └── 404.astro
│   ├── data/
│   │   └── toolsCatalog.js
│   ├── utils/
│   └── styles/
├── tests/
├── astro.config.mjs
├── package.json
└── ...
```

The exact location of existing components may be retained if moving them creates unnecessary risk. The key requirement is a clear Astro/React boundary, not a cosmetic folder reshuffle.

---

## 6. Milestones and task tracker

Update this document as work progresses. Check off an item only after implementing and verifying it. Add a short note under the milestone when a decision or deviation is made.

### Milestone 0 — Baseline and migration safety

**Goal:** Establish a reliable baseline and protect existing work.

- [ ] Inspect working tree and record all modified, staged, and untracked files.
- [ ] Confirm package manager and preserve the matching lockfile.
- [ ] Run existing tests.
- [ ] Run existing lint and typecheck scripts.
- [ ] Run the current production build.
- [ ] Record current routes and public URL behavior.
- [ ] Audit current tool catalog and renderer coverage.
- [ ] Audit browser-only APIs and localStorage/sessionStorage usage.
- [ ] Audit CSS, fonts, images, public assets, CSP, headers, and redirects.
- [ ] Create a migration branch only if the user asks; otherwise work on the current branch without branch changes.
- [ ] Record baseline failures and build output.

**Acceptance criteria**
- Baseline is documented.
- No user changes are lost.
- Existing checks and their results are known.
- A route and component migration inventory exists.

### Milestone 1 — Astro foundation

**Goal:** Add Astro without breaking the current application or changing tool behavior.

- [ ] Add Astro using the repository's package manager.
- [ ] Add and configure the official Astro React integration.
- [ ] Configure static output.
- [ ] Configure the existing project aliases and asset handling where needed.
- [ ] Configure Astro build/dev scripts without prematurely deleting useful scripts.
- [ ] Confirm the development server starts.
- [ ] Confirm a minimal Astro page builds to static HTML.
- [ ] Confirm Cloudflare Pages can serve the generated output directory.
- [ ] Preserve existing lockfile consistency.
- [ ] Document any incompatible Vite plugins or configuration that need replacement.

**Acceptance criteria**
- Astro builds static output.
- No server adapter or backend is introduced.
- React integration works.
- Existing app remains recoverable during the transition.

### Milestone 2 — Shared layout and design system

**Goal:** Move the website shell to Astro while preserving the current visual design.

- [ ] Create the shared Astro layout.
- [ ] Migrate header and footer.
- [ ] Migrate static navigation and responsive shell elements.
- [ ] Reuse existing logos, icons, fonts, CSS variables, and assets.
- [ ] Preserve responsive behavior and accessibility.
- [ ] Reimplement navigation using Astro links or standard anchors where appropriate.
- [ ] Identify interactive shell features that still need React (search modal, command palette, dropzone, pinned/recent state).
- [ ] Keep those interactive features isolated as small React islands where appropriate.
- [ ] Avoid hydrating the entire header or page just to support one interaction.
- [ ] Verify keyboard navigation, focus behavior, mobile menu, and reduced-motion behavior.

**Acceptance criteria**
- Shared shell matches the current design.
- Static shell content is present in generated HTML.
- Interactive features still work.
- No unnecessary React Router dependency remains in Astro-owned shell components.

### Milestone 3 — Homepage and category pages

**Goal:** Generate static homepage and category landing pages.

- [ ] Migrate homepage to Astro.
- [ ] Migrate category landing pages to Astro.
- [ ] Reuse catalog data for tool cards, category counts, and navigation.
- [ ] Preserve existing homepage sections and product interactions.
- [ ] Keep search, filters, and other interactive features as small islands if required.
- [ ] Add unique title and description per category.
- [ ] Add canonical URLs and social metadata.
- [ ] Add meaningful category intro content.
- [ ] Ensure category pages only link to published tools.
- [ ] Preserve existing category URLs.

**Acceptance criteria**
- Homepage and category pages are pre-rendered.
- All category links resolve.
- Existing visual and interaction behavior is preserved.
- Metadata differs correctly by page.

### Milestone 4 — First React islands: Base64, URL, HTML Encoder

**Goal:** Prove that existing tool runners can work inside Astro pages without rewrites.

- [ ] Create the dynamic Astro tool route.
- [ ] Implement catalog-to-page generation for the three pilot tools.
- [ ] Mount Base64 tool as a React island.
- [ ] Mount URL Encoder/Decoder as a React island.
- [ ] Mount HTML Encoder/Decoder as a React island.
- [ ] Preserve their existing component logic, styles, and utilities.
- [ ] Verify all current tabs, toggles, live updates, copy, clear, download, and file flows.
- [ ] Verify browser-only APIs execute only in the browser when necessary.
- [ ] Verify local file processing remains local.
- [ ] Verify direct navigation and page refresh work on all three routes.
- [ ] Verify browser back/forward navigation.
- [ ] Verify no hydration mismatch or server-render crash occurs.

**Acceptance criteria**
- Three pilot tools work on Astro-generated pages.
- Existing public URLs are preserved.
- Tool-specific React code is not unnecessarily rewritten.
- All relevant existing tests pass.

### Milestone 5 — Reusable SEO and content system

**Goal:** Make every published tool page independently discoverable and useful.

- [ ] Build a reusable SEO component/layout interface.
- [ ] Generate unique title and meta description from tool data.
- [ ] Add canonical URL generation.
- [ ] Add Open Graph and Twitter metadata.
- [ ] Add robots directives with safe defaults.
- [ ] Add breadcrumbs with visible navigation.
- [ ] Add appropriate JSON-LD (for example, WebSite, Organization, BreadcrumbList, and appropriate page-specific types only when valid).
- [ ] Add tool-specific introductory copy.
- [ ] Add accurate instructions/how-to steps where useful.
- [ ] Add examples and supported input/output details where relevant.
- [ ] Add useful FAQs only when they answer real user questions.
- [ ] Add related tools and contextual internal links.
- [ ] Ensure metadata is present in the initial generated HTML.
- [ ] Avoid duplicate titles, descriptions, canonical URLs, and structured data.
- [ ] Do not add misleading ratings, reviews, author identities, or unsupported claims.

**Acceptance criteria**
- Every published tool page has unique and accurate metadata.
- Metadata is visible in generated HTML without client-side JavaScript.
- Structured data validates and matches visible page content.
- Supporting content is useful rather than thin or duplicated.

### Milestone 6 — Remaining tool migration

**Goal:** Migrate all currently published tools without changing their functionality.

- [ ] Build and verify a complete inventory of published tools and runner mappings.
- [ ] Group migration by tool category or runner family.
- [ ] Move/reuse each existing runner under the React island boundary.
- [ ] Keep tool-specific code and browser APIs isolated from Astro page modules.
- [ ] Ensure every published tool has a generated page.
- [ ] Ensure no planned or placeholder tools are accidentally published.
- [ ] Verify file-heavy tools and large dependencies still load correctly.
- [ ] Verify workers, WASM, dynamic imports, Web Workers, and asset URLs where used.
- [ ] Verify download/export behavior.
- [ ] Verify browser permissions (camera, microphone, clipboard, etc.) where applicable.
- [ ] Verify browser compatibility and graceful unsupported-feature messages.
- [ ] Verify direct links and refreshes for all tool routes.
- [ ] Update tests when migration changes module boundaries, not just to silence failures.

**Acceptance criteria**
- Every currently published tool has a valid static page and working runner.
- No tool is silently lost.
- No planned/unimplemented tool is exposed as complete.
- Tool behavior remains equivalent to the pre-migration baseline.

### Milestone 7 — Personal workspace features and routing cleanup

**Goal:** Preserve local workspace features without making them SEO dependencies.

- [ ] Audit pinned/favorites/recent tools and local preference storage.
- [ ] Decide whether recent and favorites pages remain as static shells with client-side content.
- [ ] Keep personal workspace state in localStorage or the existing browser-local mechanism.
- [ ] Ensure static rendering does not access window, document, localStorage, sessionStorage, navigator, or File APIs at module evaluation time.
- [ ] Make browser-only hooks/components hydration-safe.
- [ ] Replace React Router navigation where Astro owns routing.
- [ ] Retain React Router only if a clearly isolated interactive sub-application still needs it.
- [ ] Remove obsolete route definitions only after equivalent Astro routes are verified.
- [ ] Remove obsolete Vite entry points/configuration only after no longer needed.
- [ ] Ensure not-found behavior works on Cloudflare Pages.

**Acceptance criteria**
- Pinned/recent/favorites behavior remains functional.
- No server-render/build crash from browser globals.
- Navigation has one clear owner.
- No dead or duplicate routing architecture remains.

### Milestone 8 — Sitemap, robots, and Cloudflare Pages

**Goal:** Ship a correct static website with production routing and crawlability.

- [ ] Generate sitemap from actual published Astro routes/catalog data.
- [ ] Include homepage, published tool pages, and indexable category pages.
- [ ] Exclude favorites, recent, private/local-only states, query variants, and non-canonical URLs unless there is a specific SEO reason.
- [ ] Ensure sitemap URLs use the canonical production origin.
- [ ] Ensure every sitemap URL returns a successful response.
- [ ] Update robots.txt with the correct sitemap location.
- [ ] Preserve and review security headers in `public/_headers`.
- [ ] Preserve and review redirects in `public/_redirects`.
- [ ] Confirm SPA fallback rules do not swallow valid static routes or 404s.
- [ ] Confirm Cloudflare Pages build command and output directory.
- [ ] Confirm no server adapter/functions are accidentally deployed.
- [ ] Test production build locally and preview the generated output.

**Acceptance criteria**
- Sitemap contains all and only intended indexable routes.
- Robots and canonical URLs agree.
- Cloudflare Pages serves direct requests and refreshes correctly.
- Static deployment works without a backend.

### Milestone 9 — Quality, performance, accessibility, and SEO verification

**Goal:** Ensure migration improves the architecture without regressions.

- [ ] Run all unit and integration tests.
- [ ] Run lint.
- [ ] Run typecheck.
- [ ] Run production build.
- [ ] Test all routes by direct URL and refresh.
- [ ] Test internal navigation and browser history.
- [ ] Test mobile, tablet, and desktop layouts.
- [ ] Test keyboard-only navigation and visible focus.
- [ ] Test accessible labels, headings, landmarks, and color contrast.
- [ ] Check generated HTML for title, description, canonical, robots, and social metadata.
- [ ] Validate sitemap XML.
- [ ] Validate JSON-LD syntax and page consistency.
- [ ] Inspect representative pages with JavaScript disabled to confirm useful static content exists.
- [ ] Check for hydration warnings and console errors.
- [ ] Check for broken links and missing assets.
- [ ] Compare bundle sizes and initial JavaScript against the recorded baseline.
- [ ] Verify static pages do not download React unless an island requires it.
- [ ] Verify tool interactions still load their required chunks.
- [ ] Check Core Web Vitals in a real deployed environment after release.

**Acceptance criteria**
- All checks pass or known pre-existing failures are documented.
- No critical route, tool, design, accessibility, or SEO regression remains.
- Initial JavaScript is not increased without a clear reason.
- Static content remains readable before island hydration.

### Milestone 10 — Release and cleanup

**Goal:** Safely replace the old SPA deployment with the Astro static site.

- [ ] Review the complete diff for accidental unrelated changes.
- [ ] Verify every old public URL.
- [ ] Verify redirects for any approved URL changes.
- [ ] Verify Cloudflare Pages configuration.
- [ ] Deploy a preview build first.
- [ ] Smoke-test the preview on desktop and mobile.
- [ ] Verify sitemap, robots, canonical URLs, and metadata on preview.
- [ ] Confirm no unexpected network requests or remote file uploads.
- [ ] Update README framework/development/build instructions.
- [ ] Update `TODO.md` to reflect completed migration-related production tasks where appropriate.
- [ ] Remove obsolete Vite/React Router files and dependencies only after confirming they are unused.
- [ ] Keep `TOOLS_TODO.md` focused on tool implementation status.
- [ ] Record final architecture and deployment details.
- [ ] Deploy production only when explicitly requested by the user.

**Acceptance criteria**
- Preview is verified.
- Documentation reflects the final architecture.
- No obsolete runtime or build configuration remains.
- Production deployment is performed only with user authorization.

---

## 7. SEO implementation checklist

Use this as the final page-level checklist for every indexable tool page.

- [ ] Unique, descriptive `<title>`
- [ ] Unique meta description
- [ ] Canonical URL
- [ ] Correct robots directive
- [ ] Open Graph title, description, URL, and image
- [ ] Twitter card metadata
- [ ] One clear H1 matching page intent
- [ ] Useful introductory explanation
- [ ] Actual interactive tool visible without excessive scrolling
- [ ] Instructions or examples where useful
- [ ] Breadcrumbs
- [ ] Related internal links
- [ ] Valid structured data, if applicable
- [ ] No placeholder content
- [ ] No duplicated boilerplate pretending to be unique content
- [ ] Page content available in initial HTML

SEO is not a guarantee of rankings. The goal is technically crawlable pages with genuinely useful content and a strong internal linking structure.

---

## 8. Technical risks and required safeguards

### Browser-only APIs and static rendering

Potentially unsafe at module scope:
- `window`
- `document`
- `localStorage` and `sessionStorage`
- `navigator`
- `File`, `Blob`, `URL.createObjectURL`
- Canvas, WebGL, AudioContext, MediaDevices
- Clipboard and browser permission APIs

Rules:
- Do not access browser globals during Astro build or server rendering.
- Put browser-only work in effects, event handlers, or client-only modules.
- Add feature detection and graceful fallback behavior.
- Do not mark every component client-only as a shortcut.
- Test build-time rendering, hydration, and actual browser interactions.

### CSS and style isolation

- Preserve existing global styles and design tokens.
- Avoid accidental CSS scope changes when moving components.
- Verify style ordering and specificity.
- Keep tool-specific styles with their tool where practical.
- Check font paths and public asset paths after migration.
- Avoid introducing a second design system.

### Dynamic dependencies, workers, and WASM

Some tools may depend on:
- Dynamic imports
- Web Workers
- WASM files
- Large third-party libraries
- Blob URLs or generated downloads

Verify each dependency under Astro/Vite's build pipeline. Do not assume a tool works because its page builds.

### SEO content quality

- Do not publish empty pages just to increase page count.
- Do not generate generic FAQs for every tool.
- Do not invent feature claims, compatibility claims, or performance claims.
- Use accurate examples and explain limitations.
- Keep canonical URLs consistent with the current public URL structure.

### Cloudflare deployment

- Static output only for this migration.
- Do not add an adapter unless the architecture changes and the user approves.
- Check headers and redirects after changing the build output.
- Verify direct navigation to nested paths and correct 404 behavior.

---

## 9. Agent execution protocol

Any coding agent working on this migration must follow these rules.

### Before starting a task

1. Read this document fully.
2. Read the relevant sections of `README.md`, `TODO.md`, and `TOOLS_TODO.md`.
3. Inspect the actual files involved; do not assume the target structure already exists.
4. Run `git status --short`.
5. Identify existing user changes and avoid touching unrelated files.
6. State which milestone and checklist items the task addresses.

### While implementing

- Work on one milestone or a clearly scoped subtask at a time.
- Prefer small, reversible changes.
- Reuse existing React tool runners and utilities.
- Preserve existing route paths and behavior.
- Keep Astro page modules free of browser-only side effects.
- Keep static content in Astro and interactivity in React islands.
- Do not introduce a backend or remote processing.
- Do not change tool functionality as part of a framework-only migration.
- Do not add placeholder pages for unfinished tools.
- Do not suppress errors or weaken tests to make the migration appear successful.
- Do not change package managers or regenerate a different lockfile.
- Do not delete Vite/React Router code until all its responsibilities have migrated.
- Do not update unrelated tool implementations or design without explicit scope.

### Before marking work complete

1. Run the relevant tests.
2. Run lint and typecheck when available.
3. Run a production build.
4. Inspect generated HTML for the pages affected.
5. Test the affected routes directly in the browser.
6. Inspect the diff for unrelated modifications.
7. Update this document's checkboxes and milestone notes.
8. Report files changed, checks run, results, known issues, and the next milestone.

### Git and deployment rules

- Never run `git reset --hard`, destructive cleanup, or broad checkout commands.
- Never discard user changes.
- Never commit, push, or deploy unless the user explicitly asks.
- Never overwrite an existing file without reading it first.
- Ask before any broad rename, deletion, URL change, or migration step that risks user work.

---

## 10. Definition of done

The migration is complete only when all of the following are true:

- [ ] Astro generates static HTML for homepage, category pages, and every published tool page.
- [ ] Existing public tool URLs remain valid.
- [ ] Every published tool has the correct React island and works as before.
- [ ] Static page content and metadata are present without client-side rendering.
- [ ] Tool pages have unique, accurate metadata and useful supporting content.
- [ ] Sitemap and robots configuration are correct.
- [ ] Personal workspace features continue to work locally.
- [ ] Browser-only APIs do not break static builds or hydration.
- [ ] Cloudflare Pages deployment works as a static site.
- [ ] Tests, lint, typecheck, and production build pass.
- [ ] No unintended backend, server adapter, or remote file-processing dependency exists.
- [ ] README and project documentation match the final architecture.
- [ ] No unrelated user changes were lost.

---

## 11. Progress log

Add newest entries at the top. Keep entries factual and concise.

| Date | Milestone | Change | Verification | Status |
| --- | --- | --- | --- | --- |
| 2026-12-18 | Planning | Created Astro + React islands migration roadmap. No application code changed. | Repository baseline and existing docs inspected. | Planned |

### Decision log

| Date | Decision | Reason |
| --- | --- | --- |
| 2026-12-18 | Use Astro with React islands and static output. | Mirabilia is a browser-first tool collection that needs crawlable static pages and interactive React tools, not a backend. |
| 2026-12-18 | Keep Cloudflare Pages. | Static Astro output fits the existing hosting approach. |
| 2026-12-18 | Preserve existing `/tool/:slug` and `/category/:category` URLs. | Avoid unnecessary URL changes and redirects. |
| 2026-12-18 | Keep the current tool catalog as the route source of truth. | Avoid maintaining a second independent list of tools. |
| 2026-12-18 | Migrate incrementally, starting with Base64, URL, and HTML Encoder. | Validate the Astro/React boundary before migrating the full catalog. |

---

## 12. Useful commands

Use the repository's existing pnpm workflow.

Commands below are examples; confirm script names in `package.json` before running.

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run tests
pnpm test

# Run lint
pnpm lint

# Run typecheck
pnpm typecheck

# Create production build
pnpm build

# Inspect working tree
git status --short
```

Do not assume all scripts exist under these exact names. Update this section after the Astro setup is complete.

---

**Agent reminder:** This is a migration plan, not permission to execute every milestone in one run. Complete work incrementally, preserve the current application until its Astro replacement is verified, and update this document as the migration progresses.
