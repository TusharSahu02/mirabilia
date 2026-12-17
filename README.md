# Mirabilia

A fast, browser-local utility studio built with React and Vite. Drop a file, search with `Cmd/Ctrl + K`, or browse 12 tool categories—all processing happens locally in your browser tab with no account required and no remote file uploads.

## Features

- **100 implemented browser-local tools** across 12 categories (`Images`, `PDF`, `Data`, `Developer`, `Text`, `Design`, `Files`, `Utilities`, `Business`, `Social`, `Media`, and `Security`)
- **Universal dropzone** that inspects dropped files or pasted text locally and recommends matching tools
- **Keyboard-first command palette** (`Cmd/Ctrl + K` or `/`) with category filters, pinned favorites, and recent history stored in `localStorage`
- **Sandhya light-mode design system** featuring warm cotton-rag paper stock, deep indigo ink, terracotta jali dividers, and rotated risograph halftone screens
- **Accessible fallbacks** including a React `ErrorBoundary`, a custom `4 ☀ 4` not-found screen, and `prefers-reduced-motion` / `prefers-contrast` support

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI components & hooks |
| Vite 6 | Dev server & production bundler |
| React Router DOM v6 | Client-side routing (`HashRouter`) |
| Lucide React | Outlined iconography (`strokeWidth: 1.75`) |
| Plain CSS + custom tokens | Sandhya design system (`src/styles/tokens.css`) |

## Project Structure

```text
mirabilia/
├── public/
│   ├── _headers              # Static-host security & caching headers
│   ├── robots.txt            # Crawler directives
│   ├── site.webmanifest      # Web app manifest
│   ├── sitemap.xml           # Site URLs
│   └── og-image.svg          # Social preview card artwork
├── src/
│   ├── components/           # AppShell, HeroDropzone, CommandSearchModal, ErrorBoundary, SplashScreen
│   ├── data/toolsCatalog.js  # Categories, tool metadata & local payload detection
│   ├── hooks/                # Workspace state (pins, history, search modal)
│   ├── pages/                # HomePage, CategoryPage, ToolWorkbenchPage, WorkspaceListsPage, NotFoundPage
│   ├── styles/tokens.css     # Sandhya color, type, spacing & paper-texture tokens
│   ├── App.jsx               # Routes & ErrorBoundary wrapper
│   └── main.jsx              # Entry point
├── DESIGN.md                 # Sandhya design system specification
├── index.html                # Document metadata, OG/Twitter tags & fonts
├── package.json
└── vite.config.js
```

## Local Development

```bash
pnpm install
pnpm dev
```

Or with npm:

```bash
npm install
npm run dev
```

## Production Build & Checks

```bash
pnpm typecheck
pnpm build
```

Output is written to `dist/`.
