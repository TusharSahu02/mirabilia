import {
  Image,
  FileText,
  Table2,
  Terminal,
  AlignLeft,
  Palette,
  FolderArchive,
  Calculator,
  Receipt,
  Share2,
  AudioWaveform,
  ShieldCheck,
} from "lucide-react";

const ICON_MAP = {
  images: Image,
  pdf: FileText,
  data: Table2,
  developer: Terminal,
  text: AlignLeft,
  design: Palette,
  files: FolderArchive,
  utilities: Calculator,
  business: Receipt,
  social: Share2,
  media: AudioWaveform,
  security: ShieldCheck,
};

export function CategoryIcon({ categoryId, size = 20, strokeWidth = 1.75 }) {
  const Icon = ICON_MAP[categoryId] || FileText;
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}

export function MirabiliaLogo({ size = 32 }) {
  return (
    <img
      src="/logo.webp"
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      className="mb-logo-mark"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "8px",
        objectFit: "cover",
        display: "block",
        flexShrink: 0,
      }}
      loading="eager"
      decoding="async"
    />
  );
}

/**
 * Decorative filled diya lamp for indigo dusk bands and footer.
 */
export function DiyaIcon({ className = "", style, size = 36 }) {
  return (
    <svg
      width={size}
      height={Math.round((size * 40) / 48)}
      viewBox="0 0 48 40"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M4 22h40c0 9-9 16-20 16S4 31 4 22Z"
        fill="#EA7424"
        stroke="#FFF7EA"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M24 3c5 6 6 10 0 15-6-5-5-9 0-15Z"
        fill="#FCE9CF"
        stroke="#FFF7EA"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Minimal engraved chhatri pavilion mark for empty states.
 */
export function ChhatriEmptyIcon({ size = 48 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M32 6v5" />
      <path d="M16 26c0-9 7-15 16-15s16 6 16 15" fill="var(--bg-sunken)" />
      <path d="M11 26h42" />
      <path d="M18 26v24M46 26v24" />
      <path d="M23 50V39c0-5 4-8 9-11 5 3 9 6 9 11v11" />
      <path d="M12 50h40M8 55h48" />
    </svg>
  );
}

/**
 * Outlined Sandhya sun glyph (matches Lucide 1.75px stroke).
 */
export function SunMark({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="5" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

/**
 * Minimal boat silhouette used in ghat dusk scenes (hero frame / 404).
 */
export function BoatSilhouette({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 70"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="78" cy="14" r="7.5" />
      <path d="M72 22h12l6 22H66Z" />
      <path d="M18 46h124c-7 14-22 22-62 22S25 60 18 46Z" />
      <path
        d="M8 62 64 38"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Retained export compatibility if imported elsewhere.
 */
export function ComicStarburstSeal() {
  return null;
}
