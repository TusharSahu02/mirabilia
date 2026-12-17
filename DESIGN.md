# Sandhya Design System

_Sandhya_ (संध्या) means twilight. The system is reverse-engineered from two risograph-style illustrations of the Varanasi ghats at sunset and a Rajput palace terrace with a chhatri and cusped arch. Both share the same visual DNA, and every rule below comes from it.

**How to use this file:** put it in the repo root. Any developer or AI coding agent building UI for this project must follow it exactly. When a rule here conflicts with a library default (Tailwind, shadcn, MUI), this file wins.

---

## 1. What the artwork actually is (the analysis)

| Observation                                                                          | Design consequence                                                                                       |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Two-ink print look: indigo shadows and warm sun colors on cream paper                | Palette is cream paper, saffron, terracotta and one deep indigo "ink". No other hues in the core system. |
| Visible fine halftone dot screen over everything                                     | A subtle dot texture is the signature surface. It is applied to large surfaces only, never over text.    |
| Hard, flat color shapes with no soft gradients except the sky                        | No blurry drop shadows. Shadows are hard offsets, like print misregistration.                            |
| Engraved, detailed architecture: jali lattice, cusped arches, domes, steps           | Pattern and shape vocabulary: pointed arch, chhatri dome, jali diamond lattice, stepped ghat edges.      |
| Dark indigo silhouettes against a warm glowing sky (boat, trees, people)             | Dark elements are always indigo, never black. Text is indigo ink, never #000.                            |
| Composition is weighted: calm empty sky on one side, dense architecture on the other | Layouts are asymmetric. Content lives in the calm space, ornament sits in the dense side.                |
| Warm glow points (diyas, sun) are the only bright accents                            | The saffron accent is used sparingly, only where attention is needed.                                    |
| Foliage and flowers add a cool blue and a pale cream bloom                           | Lapis blue is the secondary cool accent (links, info). Cream is the highlight.                           |

**Single memorable element:** the sun. A flat saffron disc, halftone-textured, appears in the hero, the 404 page, the loader and the switch thumb. Everything else stays quieter.

---

## 2. Color

### 2.1 Core palette (sampled and normalised from the images)

```css
:root {
  color-scheme: light;

  /* Paper (warm cotton rag stock; smooth raised cards sit cleanly on top) */
  --paper-50: #faf0df; /* page background: warm rag cream */
  --paper-100: #fff8ec; /* raised surface, nav, cards: crisp top stock */
  --paper-200: #f1dec1; /* sunken surface, chips, table header, hover wash */
  --paper-300: #edb885; /* peach sky tone, decorative only */

  /* Saffron (the sun, flags, diya glow: the primary action color) */
  --saffron-300: #f7a866;
  --saffron-400: #f28f43;
  --saffron-500: #ec7420; /* primary brand / sun (5.48:1 w/ indigo-900) */
  --saffron-600: #cf5e14; /* pressed, large text on paper only */

  /* Terracotta (sandstone walls and arches: secondary warm) */
  --terracotta-500: #c2532b;
  --terracotta-600: #b54322; /* links, text accents (4.91:1 on paper-50, 5.25:1 on paper-100) */
  --terracotta-700: #8d3117; /* high-contrast terracotta on sunken stock */

  /* Indigo (the ink: text, borders, silhouettes) */
  --indigo-400: #5560a8;
  --indigo-500: #3a4690;
  --indigo-600: #3b436e; /* muted text (8.40:1 on paper-50, 8.98:1 on paper-100) */
  --indigo-700: #272f66;
  --indigo-800: #1e254b; /* borders, strong architectural bands */
  --indigo-900: #171e3f; /* body text, darkest ink surface */
  --indigo-950: #0f142d; /* deepest ink accents */

  /* Lapis (the cool leaf blue from the terrace artwork: info, focus) */
  --lapis-500: #26467a; /* 8.30:1 on paper-50 */
  --lapis-300: #8fa6d0;

  /* Functional (muted to sit inside the print palette) */
  --sage-600: #4f7040; /* success */
  --sage-100: #e3ebd6;
  --marigold-500: #e2a32a; /* warning */
  --marigold-100: #fbebc2;
  --vermilion-600: #b3261e; /* error / destructive */
  --vermilion-100: #f8d9d2;
}
```

### 2.2 Semantic tokens

```css
:root {
  --bg: var(--paper-50);
  --bg-raised: var(--paper-100);
  --bg-sunken: var(--paper-200);
  --bg-inverse: var(--indigo-900);

  --text: var(--indigo-900); /* 15:1 on paper-50 */
  --text-muted: var(--indigo-600); /* 8:1 on paper-50 */
  --text-inverse: var(--paper-50);
  --text-link: var(--terracotta-600);
  --text-link-hover: var(--terracotta-700);

  --border: var(--indigo-800); /* the "ink line" */
  --border-soft: rgb(23 30 63 / 0.2);

  --accent: var(--saffron-500);
  --accent-ink: var(
    --indigo-900
  ); /* text ON saffron (6:1). Never white on saffron. */
  --secondary: var(--terracotta-600);
  --focus: var(--indigo-500);

  --success: var(--sage-600);
  --success-bg: var(--sage-100);
  --warning: var(--marigold-500);
  --warning-bg: var(--marigold-100);
  --danger: var(--vermilion-600);
  --danger-bg: var(--vermilion-100);
  --info: var(--lapis-500);
}
```

### 2.3 Light mode only

Mirabilia is intentionally **light mode only** (`color-scheme: light`). The visual identity depends on warm cream rag paper taking up most of the canvas with deep indigo used strictly as ink, shadows, and architectural bands (such as the Security band and footer). Do not add a dark-mode toggle or invert the canvas.

### 2.4 Gradients (only two exist)

```css
--sky-dusk: linear-gradient(
  180deg,
  #d9682b 0%,
  #ee914e 36%,
  #faba70 72%,
  #fde3b8 100%
); /* ghat sky */
--sky-day: linear-gradient(180deg, #f2c9a0 0%, #f8ddba 100%); /* terrace sky */
```

Use gradients only for scene or hero backgrounds. Never on buttons, cards, text or as decorative washes.

### 2.5 Color rules

1. Text on saffron is always `--indigo-900`. Text on terracotta, indigo and vermilion is `--paper-50`.
2. Saffron-500 is not for body text (about 3:1). Use `--terracotta-600` for colored text.
3. Never use pure `#000` or `#FFF`. Black is indigo-900 and white is paper-50.
4. Saffron is the only "call to attention" color. At most one saffron primary action per viewport.

---

## 3. Typography

The artwork contains no text, so these are matched to its character: warm, slightly soft old-style serifs for engraved elegance, and a clean humanist grotesque for legibility. Both are free on Google Fonts and have Devanagari companions, which matters for an India-facing product.

| Role               | Latin                                   | Devanagari                | Notes                                                     |
| ------------------ | --------------------------------------- | ------------------------- | --------------------------------------------------------- |
| Display / headings | **Fraunces** (variable: `opsz`, `SOFT`) | **Tiro Devanagari Hindi** | Weight 500 to 700. `SOFT` 50 for a gentle, hand-cut feel. |
| Body / UI          | **Hanken Grotesk**                      | **Noto Sans Devanagari**  | Weights 400, 500, 600.                                    |
| Code               | **JetBrains Mono**                      | none                      | Code blocks only. Not for decorative labels.              |

### 3.1 Next.js setup (`app/layout.tsx`)

```tsx
import {
  Fraunces,
  Hanken_Grotesk,
  JetBrains_Mono,
  Tiro_Devanagari_Hindi,
  Noto_Sans_Devanagari,
} from "next/font/google";

const display = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  variable: "--font-display",
  display: "swap",
});
const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
const displayDeva = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: "400",
  variable: "--font-display-deva",
  display: "swap",
});
const bodyDeva = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-body-deva",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${displayDeva.variable} ${bodyDeva.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
```

```css
:root {
  --font-display-stack:
    var(--font-display), var(--font-display-deva), Georgia, serif;
  --font-body-stack:
    var(--font-body), var(--font-body-deva), system-ui, sans-serif;
  --font-mono-stack: var(--font-mono), ui-monospace, monospace;
}
body {
  font-family: var(--font-body-stack);
  color: var(--text);
  background: var(--bg);
}
h1,
h2,
h3,
h4 {
  font-family: var(--font-display-stack);
  font-variation-settings: "SOFT" 50;
}
```

### 3.2 Type scale (major third, 1.25, fluid at the top end)

| Token     | Size / line-height              | Font     | Weight | Tracking | Use                      |
| --------- | ------------------------------- | -------- | ------ | -------- | ------------------------ |
| `display` | clamp(56px, 9vw, 112px) / 0.95  | Fraunces | 600    | -0.03em  | Hero only, one per page  |
| `h1`      | clamp(40px, 5vw, 64px) / 1.05   | Fraunces | 600    | -0.02em  | Page titles              |
| `h2`      | clamp(30px, 3.5vw, 44px) / 1.15 | Fraunces | 600    | -0.015em | Sections                 |
| `h3`      | 28px / 1.25                     | Fraunces | 600    | -0.01em  | Sub-sections             |
| `h4`      | 22px / 1.3                      | Fraunces | 600    | 0        | Card titles              |
| `lead`    | 20px / 1.55                     | Hanken   | 400    | 0        | Intro paragraphs         |
| `body`    | 16px / 1.6                      | Hanken   | 400    | 0        | Default                  |
| `body-sm` | 14px / 1.5                      | Hanken   | 400    | 0        | Helper text, table cells |
| `label`   | 14px / 1.3                      | Hanken   | 600    | 0.01em   | Form labels, button text |
| `caption` | 12px / 1.4                      | Hanken   | 500    | 0.01em   | Meta, timestamps         |

### 3.3 Typography rules

- Sentence case everywhere. No all-caps eyebrows or labels above headings.
- Line length is 45 to 70 characters (`max-width: 65ch`). Left-aligned. Never justify.
- Devanagari needs extra air: line-height +0.1 (body 1.7), no negative tracking.
- Use `font-variant-numeric: tabular-nums` for prices, tables and counters.
- Do not accent a single word in a headline with italic or a different color. Let the whole headline carry the type.
- Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.

---

## 4. Texture and surfaces

The halftone screen is the print soul of the artwork. It is a surface treatment, not an element.

```css
/* Fine halftone screen (the dot grid visible in both artworks) */
.halftone::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(
    circle,
    rgb(21 26 60 / 0.35) 0.8px,
    transparent 1.1px
  );
  background-size: 3px 3px;
  mix-blend-mode: multiply;
  opacity: 0.35;
}
.halftone {
  position: relative;
  isolation: isolate;
}

/* Coarse halftone for large shapes (sun, hero blocks) */
.halftone-coarse::after {
  background-size: 5px 5px;
  opacity: 0.5;
}
```

Rules:

1. Apply the laid cotton-rag paper texture (`--paper-vignette`, `--paper-laid`, fine `--paper-tooth` — no low-frequency cloud mottle) to the raw `body` background and `--bg-sunken` bands; keep raised cards (`--bg-raised`) smooth so they separate cleanly off the stock like cut paper overlays.
2. Use a rotated `28deg` SVG `<pattern>` halftone screen on hero scenes, the sun, and specimen strips to avoid 90-degree screen-door moire.
3. Never layer texture over body text, inputs or form controls. Keep pseudo-element screens behind content with `z-index: -1`.
4. All textures are off when `prefers-contrast: more` is set.

### 4.1 Photography and imagery

All photos are duotone (indigo shadows to cream highlights), with halftone on top for large images.

```html
<svg width="0" height="0" aria-hidden="true">
  <filter id="duotone-sandhya" color-interpolation-filters="sRGB">
    <feColorMatrix
      type="matrix"
      values="0.33 0.59 0.11 0 0  0.33 0.59 0.11 0 0  0.33 0.59 0.11 0 0  0 0 0 1 0"
    />
    <feComponentTransfer>
      <feFuncR type="table" tableValues="0.118 0.988" />
      <feFuncG type="table" tableValues="0.141 0.914" />
      <feFuncB type="table" tableValues="0.314 0.812" />
    </feComponentTransfer>
  </filter>
</svg>
```

```css
.img-duotone {
  filter: url(#duotone-sandhya);
}
```

Use it on avatars, thumbnails and galleries to keep user-supplied images on-brand.

---

## 5. Shape language

### 5.1 Radius

```css
--r-xs: 4px; /* checkboxes, tags */
--r-sm: 8px; /* inputs, buttons */
--r-md: 12px; /* cards, dropdowns */
--r-lg: 20px; /* modals, large panels */
--r-full: 999px; /* switches, avatars */
--r-arch: 999px 999px 12px 12px; /* pointed-arch top: hero image frames, one per page */
```

Radii are hierarchical: small controls are tighter, large containers are rounder. Do not use one radius for everything.

### 5.2 Borders

- Default: `1.5px solid var(--border)`. This is the engraved ink line.
- Soft dividers: `1px solid var(--border-soft)`.
- Focus and emphasis may go to 2px. Never use 1px solid grey.

### 5.3 Shadows (hard print offsets, never blur)

```css
--shadow-ink: var(--indigo-900);
--shadow-xs: 2px 2px 0 var(--shadow-ink);
--shadow-sm: 3px 3px 0 var(--shadow-ink);
--shadow-md: 5px 5px 0 var(--shadow-ink);
--shadow-lg: 8px 8px 0 var(--shadow-ink);
--shadow-warm: 5px 5px 0 var(--terracotta-600); /* alt offset for feature cards */
--glow-diya: 0 0 28px 6px rgb(242 143 67 / 0.45); /* only on lamps, sun, 404 */
```

Elevation is communicated by offset distance: resting 3px, hover 5px, pressed 1px.

### 5.4 Signature shapes

- **Pointed arch (ogee):** frames hero images, the 404 door and feature illustrations.
- **Chhatri dome:** brand mark and empty-state illustration base.
- **Jali lattice:** divider strips, footer pattern, card corners.
- **Ghat steps:** stepped progress bars and stepped section transitions (see 9.6).
- **Sun disc:** loader, switch thumb, 404, hero.

```svg
<!-- Pointed arch (clip or frame). viewBox 0 0 120 160 -->
<path d="M0 160V84C0 50 30 30 60 0c30 30 60 50 60 84v76Z"/>

<!-- Jali tile (repeat as pattern). viewBox 0 0 32 32 -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <path d="M16 2 30 16 16 30 2 16Z M16 9l7 7-7 7-7-7Z" fill="none" stroke="#C2532B" stroke-width="1.2"/>
  <circle cx="16" cy="16" r="1.8" fill="#C2532B"/>
</svg>
```

```css
.jali-strip {
  height: 24px;
  background: url("/patterns/jali.svg") repeat-x center / 24px 24px;
  border-block: 1.5px solid var(--border);
}
```

---

## 6. Spacing, grid and layout

- Base unit: 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Container: max 1200px, padding 24px (mobile 16px). Prose max 65ch.
- Grid: 12 columns, 24px gutter (16px on mobile).
- Section rhythm: 96px vertical on desktop, 64px on tablet, 48px on mobile.
- Breakpoints: `sm 640`, `md 768`, `lg 1024`, `xl 1280`.

### 6.1 Composition principle: weighted asymmetry

The artwork puts the open sky on one side and dense architecture on the other. Pages follow it:

```
┌──────────────────────────────────────────────┐
│  calm sky (headline, copy,      │ dense scene │
│  primary action)  7 cols        │ (arch/image │
│  left-aligned                   │ frame) 5col │
└──────────────────────────────────────────────┘
```

- The text block sits in the calm zone, left-aligned with generous negative space.
- Ornament and imagery are anchored to one edge and may bleed off the viewport. Do not center everything.
- Below the hero, sections are not identical card grids. Vary the rhythm with a full-bleed band, a two-column split, then a list.

---

## 7. Motion

```css
--ease-dusk: cubic-bezier(
  0.22,
  0.61,
  0.36,
  1
); /* slow settle, like a sun setting */
--ease-snap: cubic-bezier(0.3, 0, 0.2, 1);
--dur-fast: 120ms; /* hover, press */
--dur-base: 200ms; /* controls */
--dur-slow: 320ms; /* modals, drawers */
--dur-scene: 1200ms; /* the one hero moment */
```

Rules:

1. **One orchestrated moment per page:** the sun rises into place on load (translateY 40px to 0, 1.2s, `--ease-dusk`). Nothing else animates on load.
2. No fade-and-slide-up entrances on every section. No hover lift on every card.
3. Motion answers an action: button press, toggle, dropdown open, toast arrival.
4. Ambient loops are limited to diya flames (a 3s subtle flicker) and are decorative.
5. Honor reduced motion:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 8. Iconography

**Base set:** Lucide (`lucide-react`), restyled with these constants.

| Property               | Value                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| Grid                   | 24 x 24                                                                                     |
| Stroke                 | 1.75px, `round` caps and joins                                                              |
| Stroke color           | `currentColor` (indigo-900 by default)                                                      |
| Sizes                  | 16 (inline), 20 (controls), 24 (default), 32 (feature)                                      |
| Style                  | Outlined. Rounded terminals echo the engraving line.                                        |
| Duotone variant        | Fill `--paper-200` or `--saffron-300` at 100% under the stroke. Use for feature icons only. |
| Feature icon container | 56px pointed-arch shape (`--r-arch`), `--paper-100` fill, 1.5px ink border, `--shadow-xs`   |

```tsx
import { Search } from "lucide-react";
<Search size={20} strokeWidth={1.75} aria-hidden />;
```

**Custom brand icons** (draw in the same stroke weight): sun, diya, arch, chhatri, lotus, boat, flag, jali tile. Starter shapes:

```svg
<!-- Sun -->
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>

<!-- Diya (filled version, for decorative use) -->
<svg viewBox="0 0 48 40"><path d="M4 22h40c0 9-9 16-20 16S4 31 4 22Z" fill="#EA7424" stroke="#151A3C" stroke-width="2" stroke-linejoin="round"/><path d="M24 3c5 6 6 10 0 15-6-5-5-9 0-15Z" fill="#FCE9CF" stroke="#151A3C" stroke-width="2" stroke-linejoin="round"/></svg>
```

Rules:

1. Icons never stand alone as the only label for an action. Pair them with text or add `aria-label`.
2. Do not mix filled and outlined icons in one row.
3. Icon color is `currentColor`. Never colored except status icons (success, warning, danger, info).

---

## 9. Components

All components share: 1.5px ink border, hard offset shadow, indigo text, `--ease-snap` on state changes, and a visible focus ring.

### 9.0 Global focus

```css
:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
  border-radius: inherit;
}
```

### 9.1 Buttons

| Variant       | Background    | Text           | Border           | Shadow                             | Use                                   |
| ------------- | ------------- | -------------- | ---------------- | ---------------------------------- | ------------------------------------- |
| **Primary**   | saffron-500   | indigo-900     | 1.5px indigo-900 | `--shadow-sm`                      | The one main action                   |
| **Secondary** | indigo-800    | paper-50       | 1.5px indigo-900 | `--shadow-sm` (saffron-500 offset) | Supporting action                     |
| **Outline**   | paper-50      | indigo-900     | 1.5px indigo-900 | `--shadow-xs`                      | Neutral actions                       |
| **Ghost**     | transparent   | terracotta-600 | none             | none                               | Tertiary, inline. Underline on hover. |
| **Danger**    | vermilion-600 | paper-50       | 1.5px indigo-900 | `--shadow-sm`                      | Destructive                           |

Sizes: `sm` 36px tall, 14px text, 16px padding. `md` 44px, 16px text, 20px padding. `lg` 52px, 18px text, 28px padding. Radius `--r-sm`. Label font Hanken 600. Minimum touch target 44px on mobile.

States:

- **Hover:** `translate(-1px, -1px)` and shadow grows to `--shadow-md`.
- **Pressed:** `translate(2px, 2px)` and shadow shrinks to 1px (it looks pressed into paper).
- **Disabled:** background `--paper-200`, text `rgb(21 26 60 / 0.45)`, no shadow, `cursor: not-allowed`.
- **Loading:** label stays, a small rising-sun spinner replaces the leading icon, `aria-busy="true"`.

Button copy: say what happens ("Save changes", "Book a seat"). No "Submit", no trailing arrows.

```tsx
// components/ui/button.tsx
import { cva, type VariantProps } from "class-variance-authority";

const button = cva(
  "inline-flex items-center justify-center gap-2 font-body font-semibold rounded-sm border-[1.5px] border-indigo-900 " +
    "transition-[transform,box-shadow] duration-150 ease-snap " +
    "disabled:bg-paper-200 disabled:text-indigo-900/45 disabled:shadow-none disabled:cursor-not-allowed disabled:translate-x-0 disabled:translate-y-0",
  {
    variants: {
      variant: {
        primary:
          "bg-saffron-500 text-indigo-900 shadow-print-sm hover:-translate-x-px hover:-translate-y-px hover:shadow-print-md active:translate-x-0.5 active:translate-y-0.5 active:shadow-print-xs",
        secondary:
          "bg-indigo-800 text-paper-50 shadow-[3px_3px_0_#EA7424] hover:-translate-x-px hover:-translate-y-px hover:shadow-[5px_5px_0_#EA7424] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#EA7424]",
        outline:
          "bg-paper-50 text-indigo-900 shadow-print-xs hover:bg-paper-100 hover:shadow-print-sm active:translate-x-px active:translate-y-px active:shadow-none",
        ghost:
          "border-transparent bg-transparent text-terracotta-600 hover:underline underline-offset-4 shadow-none",
        danger:
          "bg-vermilion-600 text-paper-50 shadow-print-sm hover:-translate-x-px hover:-translate-y-px hover:shadow-print-md active:translate-x-0.5 active:translate-y-0.5 active:shadow-print-xs",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-base",
        lg: "h-[52px] px-7 text-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export function Button({
  variant,
  size,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof button>) {
  return <button className={button({ variant, size, className })} {...props} />;
}
```

### 9.2 Inputs and form controls

**Text input / textarea / select**

- Height 44px (textarea min 112px). Padding 0 14px. Radius `--r-sm`.
- Background `--paper-50`. Border 1.5px `--indigo-800`. Text 16px (prevents iOS zoom). Placeholder `--indigo-600` at 65% opacity.
- Inset shadow: `inset 2px 2px 0 rgb(30 36 80 / 0.08)` so the field looks pressed into the paper.
- Hover: border `--indigo-900`.
- **Focus:** border `--terracotta-600`, `box-shadow: 3px 3px 0 var(--saffron-400)`. The outline ring is suppressed here because the offset shadow serves as the visible indicator.
- **Error:** border `--vermilion-600`, shadow `3px 3px 0 var(--vermilion-100)`, message below with an alert icon.
- **Disabled:** background `--paper-200`, text 45% opacity.
- **Success (optional):** border `--sage-600`, check icon at the right.

**Label** sits above the field, 14px / 600, sentence case. A required field adds "(required)" text, not just a red asterisk. **Helper text** is 14px `--text-muted` under the field. **Error text** is 14px `--vermilion-600`, written as what to fix: "Enter a 10-digit mobile number."

```tsx
export function Field({ label, hint, error, id, ...props }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className={
          "h-11 rounded-sm border-[1.5px] bg-paper-50 px-3.5 text-base text-indigo-900 " +
          "shadow-[inset_2px_2px_0_rgb(30_36_80/0.08)] placeholder:text-indigo-600/65 " +
          "transition-[border-color,box-shadow] duration-150 " +
          "hover:border-indigo-900 focus:outline-none focus:border-terracotta-600 focus:shadow-[3px_3px_0_#F28F43] " +
          "disabled:bg-paper-200 disabled:text-indigo-900/45 " +
          (error
            ? "border-vermilion-600 shadow-[3px_3px_0_#F8D9D2]"
            : "border-indigo-800")
        }
        {...props}
      />
      {error ? (
        <p id={`${id}-err`} className="text-sm text-vermilion-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-indigo-600">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
```

**Checkbox:** 20px square, radius 4, 1.5px ink border. Checked: indigo-800 fill with a paper-50 check, 2px stroke.
**Radio:** 20px circle, 1.5px ink border. Selected: a saffron-500 dot (10px) with an ink outline, like a lit lamp.
**Switch:** 44 x 24 pill track. Off: `--paper-200` with ink border. On: `--indigo-800`. The thumb is a 18px saffron sun disc with an ink border. It slides 200ms `--ease-dusk`.
**Select / dropdown menu:** same field style, a chevron at the right, menu panel `--paper-50`, 1.5px border, `--shadow-md`, items 40px tall, hover `--paper-200`, selected item has a saffron 3px left bar.
**Search field:** field style with a leading search icon, and a clear button once it has text.
**OTP / PIN input:** a row of 48px square cells, 8px gap, same field styling.

### 9.3 Cards

- Background `--paper-100`, 1.5px ink border, radius `--r-md`, `--shadow-sm`. Padding 24px.
- Interactive cards: hover moves `-1px, -1px` and grows the shadow to `--shadow-md`. Non-interactive cards do not move.
- Featured card: swap the shadow to `--shadow-warm` (terracotta offset) and optionally add a jali strip along the top edge.
- The image area uses duotone, and a hero card may use `--r-arch` framing.
- Never build a page entirely out of identical cards.

### 9.4 Navigation

- **Top bar:** `--paper-100` background, 64px tall, bottom border 1.5px ink, then a 24px `jali-strip` below on the home page only. Logo left, links centered or left, primary button right.
- **Links:** 16px / 500. Active link has a 3px saffron underline offset 6px. Hover swaps to terracotta-600.
- **Mobile:** a 44px menu button opens a full-height drawer of `--paper-50` with large Fraunces links (28px).
- **Breadcrumbs:** 14px, separated by a small chevron icon. The last item is non-link bold.
- **Tabs:** underline style. The active tab gets a 3px saffron bar and ink text. Inactive tabs are `--text-muted`.
- **Pagination:** square 40px buttons (outline variant). The current page is filled indigo-800 with paper text.

### 9.5 Feedback components

- **Alert / banner:** tinted background (`--success-bg`, `--warning-bg`, `--danger-bg`, or `--paper-200` for info), 1.5px ink border, 3px offset left edge in the status color, status icon, title (600) plus one line of text.
- **Toast:** bottom-center on mobile, bottom-right on desktop. `--indigo-900` background, paper-50 text, `--shadow-md` in saffron. Auto-dismiss 5s. Copy repeats the action: "Saved" after "Save changes".
- **Badge / tag:** 24px tall, 4px radius, 12px text 600, 1.5px border. Variants: neutral (paper-200), saffron, terracotta, lapis, sage, vermilion.
- **Tooltip:** `--indigo-900` background, paper-50 text, 8px radius, 12px text. No arrow shadow.
- **Modal:** `--paper-50`, 1.5px border, `--r-lg`, `--shadow-lg`, backdrop `rgb(21 26 60 / 0.6)`. Title in Fraunces h3. Actions are right-aligned: outline cancel, then primary. A confirm modal for a destructive action uses the danger button.
- **Progress:** linear bars are stepped (ghat steps): segmented blocks with 2px gaps in saffron-500 on paper-200, 12px tall, ink border. Spinners are a rising sun: a saffron semicircle moving up from a horizon line.
- **Skeleton:** `--paper-200` blocks with a slow coarse-halftone shimmer. Pause under reduced motion.

### 9.6 Data display

- **Table:** header row `--paper-200`, 600 text, bottom border 1.5px ink. Rows separated by `--border-soft`. Row hover `--paper-100`. Numbers right-aligned and tabular. No zebra stripes.
- **List:** 16px rows, 12px vertical padding, soft dividers.
- **Avatar:** 40px circle, 1.5px ink border, duotone image, initials in Fraunces 600 on `--paper-200` fallback.
- **Stat block:** only when the figure is the content. Number in Fraunces 600, label in body-sm below.
- **Divider:** soft 1px for in-content. Jali strip for major section breaks. A stepped ghat edge (clip-path steps) between a paper section and an indigo section.

### 9.7 Footer

`--indigo-900` background, paper-50 text, terracotta jali strip along the top edge, a row of small diya icons bottom-right as the only decoration. Links 16px, hover saffron-300. Legal text 12px `--paper-300`.

### 9.8 Empty states

An illustration (chhatri, boat or diya, drawn in the ink style), one sentence on what is empty, and one primary action. Example: "No saved colleges yet. Save a college and it shows up here." Button: "Browse colleges".

---

## 10. The 404 page

The sun is the zero in 404. The scene mirrors the ghat artwork: dusk sky, a lone boat, diyas floating on the water. Copy explains what happened and what to do, with no apology and no joke that blocks the way home.

### 10.1 Layout

```
┌────────────────────────────────────────────────────┐
│  sky-dusk gradient + coarse halftone               │
│                                                    │
│   4 ( ☀ ) 4          ← Fraunces display, sun = 0   │
│   We can't find that page.                         │
│   It may have moved, or the link has a typo.       │
│   [ Back to home ]  [ Search the site ]            │
│                                                    │
│   ~~~~~~ water, boat silhouette, floating diyas ~~~│
└────────────────────────────────────────────────────┘
```

### 10.2 Implementation (`app/not-found.tsx`)

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col justify-between overflow-hidden bg-sky-dusk text-indigo-900">
      <div
        className="halftone-layer pointer-events-none absolute inset-0 -z-10"
        aria-hidden
      />

      <section className="mx-auto w-full max-w-[1200px] px-6 pt-24 md:pt-32">
        <h1
          aria-label="404"
          className="font-display text-[clamp(88px,18vw,220px)] font-semibold leading-[0.9] tracking-[-0.03em]"
        >
          4
          <span
            aria-hidden
            className="mx-[0.04em] inline-block size-[0.72em] translate-y-[0.02em] rounded-full bg-saffron-500 border-[1.5px] border-indigo-900 shadow-diya animate-sunrise"
          />
          4
        </h1>
        <p className="mt-6 font-display text-3xl font-semibold">
          We can't find that page.
        </p>
        <p className="mt-3 max-w-[48ch] text-lg">
          It may have moved, or the link has a typo. Check the address, or go
          back to a page that exists.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/search">Search the site</Link>
          </Button>
        </div>
      </section>

      {/* Water, boat and diyas */}
      <div className="relative h-40 md:h-56" aria-hidden>
        <div className="absolute inset-x-0 bottom-0 h-28 bg-indigo-800 md:h-40" />
        <svg
          className="absolute bottom-20 left-[12%] w-32 md:bottom-32 md:w-44"
          viewBox="0 0 160 70"
          fill="#1E2450"
        >
          <circle cx="78" cy="14" r="8" />
          <path d="M72 22h12l6 22H66z" />
          <path d="M20 46h120c-6 14-20 22-60 22S26 60 20 46Z" />
          <path d="M8 62 62 38" stroke="#1E2450" stroke-width="3" />
        </svg>
        <div className="absolute bottom-6 right-[8%] flex gap-6 md:gap-10">
          {[0, 1, 2].map((i) => (
            <svg
              key={i}
              viewBox="0 0 48 40"
              className="w-9 md:w-12 animate-flicker"
              style={{ animationDelay: `${i * 0.7}s` }}
            >
              <path
                d="M4 22h40c0 9-9 16-20 16S4 31 4 22Z"
                fill="#EA7424"
                stroke="#FFF7EA"
                strokeWidth="2"
              />
              <path
                d="M24 3c5 6 6 10 0 15-6-5-5-9 0-15Z"
                fill="#FCE9CF"
                stroke="#FFF7EA"
                strokeWidth="2"
              />
            </svg>
          ))}
        </div>
      </div>
    </main>
  );
}
```

Required CSS and Tailwind pieces: `bg-sky-dusk` (the gradient from 2.4), `halftone-layer` (the coarse halftone from section 4), `shadow-diya` (`--glow-diya`), `animate-sunrise` (1.2s, once), `animate-flicker` (3s loop on the flame), both disabled under reduced motion.

Variants:

- **403:** "You don't have access to this page." Button: "Sign in", then "Back to home".
- **500:** "Something went wrong on our side." Button: "Try again". Show a reference ID if available.
- **Offline:** "You're offline. Reconnect and try again."

---

## 11. Tailwind configuration

### Tailwind v3 (`tailwind.config.ts`)

```ts
import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          50: "#FAF0DF",
          100: "#FFF8EC",
          200: "#F1DEC1",
          300: "#EDB885",
        },
        saffron: {
          300: "#F7A866",
          400: "#F28F43",
          500: "#EC7420",
          600: "#CF5E14",
        },
        terracotta: { 500: "#C2532B", 600: "#B54322", 700: "#8D3117" },
        indigo: {
          400: "#5560A8",
          500: "#3A4690",
          600: "#3B436E",
          700: "#272F66",
          800: "#1E254B",
          900: "#171E3F",
          950: "#0F142D",
        },
        lapis: { 300: "#8FA6D0", 500: "#26467A" },
        sage: { 100: "#E3EBD6", 600: "#4F7040" },
        marigold: { 100: "#FBEBC2", 500: "#E2A32A" },
        vermilion: { 100: "#F8D9D2", 600: "#B3261E" },
      },
      fontFamily: {
        display: [
          "var(--font-display)",
          "var(--font-display-deva)",
          "Georgia",
          "serif",
        ],
        body: [
          "var(--font-body)",
          "var(--font-body-deva)",
          "system-ui",
          "sans-serif",
        ],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "20px",
        arch: "999px 999px 12px 12px",
      },
      boxShadow: {
        "print-xs": "2px 2px 0 #151A3C",
        "print-sm": "3px 3px 0 #151A3C",
        "print-md": "5px 5px 0 #151A3C",
        "print-lg": "8px 8px 0 #151A3C",
        warm: "5px 5px 0 #A64322",
        diya: "0 0 28px 6px rgb(242 143 67 / 0.45)",
      },
      backgroundImage: {
        "sky-dusk":
          "linear-gradient(180deg,#B8735F 0%,#E58F5E 40%,#F6B27E 75%,#FAD2A4 100%)",
        "sky-day": "linear-gradient(180deg,#F2C9A0 0%,#F8DDBA 100%)",
      },
      transitionTimingFunction: {
        dusk: "cubic-bezier(0.22,0.61,0.36,1)",
        snap: "cubic-bezier(0.3,0,0.2,1)",
      },
      keyframes: {
        sunrise: {
          from: { transform: "translateY(40px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        flicker: {
          "0%,100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04) translateY(-1px)" },
        },
      },
      animation: {
        sunrise: "sunrise 1.2s cubic-bezier(0.22,0.61,0.36,1) both",
        flicker: "flicker 3s ease-in-out infinite",
      },
    },
  },
} satisfies Config;
```

### Tailwind v4

Move the same values into an `@theme { --color-paper-50: #FFF7EA; ... }` block in your global CSS. Names and values are identical.

---

## 12. Voice and copy

- Plain, active, sentence case. Name things by what users understand.
- Buttons say the outcome: "Save changes", "Download brochure", "Book a counselling call".
- Errors state what happened and how to fix it. They do not apologize and are never vague.
- Empty states are invitations to act.
- Keep an action's name consistent through the flow: the "Publish" button produces a "Published" toast.
- Cultural motifs belong in the visuals, not in forced Hindi or Sanskrit words in the UI copy. Use Devanagari only where the content is actually in Hindi.

---

## 13. Accessibility checklist

- Body text 15:1 on paper-50. Muted text 8:1. Text on saffron 6:1. Paper text on terracotta-600 5.7:1.
- Saffron-500 and saffron-600 are never used as text color on paper for body-size text.
- Visible focus on every interactive element (3px outline with 3px offset, or the input offset shadow).
- Touch targets are at least 44 x 44px.
- Status is never color-only: always an icon plus text.
- Reduced motion and high-contrast preferences are respected (texture off, shadows kept).
- Form fields have visible labels, linked errors (`aria-describedby`) and `aria-invalid`.

---

## 14. Do and don't

**Do**

- Use ink borders and hard offset shadows on interactive surfaces.
- Keep one saffron primary action per view.
- Keep layouts asymmetric: calm space for content, dense ornament on one edge.
- Treat the sun as the single memorable element and keep everything around it quiet.
- Make every image duotone.

**Don't**

- No soft blurry shadows, glassmorphism, neon or purple-blue gradients.
- No pure black or pure white.
- No identical rounded-card grids for whole pages, and no single radius for every element.
- No all-caps tracked eyebrow labels, no "A · B · C" meta strings, no "→" appended to buttons.
- No scroll-triggered fade-up on every section and no hover lift on every card.
- No emoji as icons.
- No halftone over text or inputs.

---

## 15. Build order for an existing site

1. Add the tokens (section 2 and 5 CSS) to `globals.css`, and the Tailwind config (section 11).
2. Load the fonts (section 3.1) and set the type scale.
3. Rebuild Button, Input and Card first, since they define the look.
4. Replace the nav, footer, alerts, toasts and modals.
5. Add the duotone filter and the halftone utility. Apply them to the hero and images.
6. Ship the 404, 403 and 500 pages and the empty states.
7. Audit against sections 13 and 14.
