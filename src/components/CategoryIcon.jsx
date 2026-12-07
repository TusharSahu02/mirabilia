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

export function CategoryIcon({ categoryId, size = 16, strokeWidth = 2.4 }) {
  const Icon = ICON_MAP[categoryId] || FileText;
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}

/**
 * Cel-Shaded Cartoon Mascot / Studio Emblem for Mirabilia
 */
export function MirabiliaLogo({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="mb-logo-mark"
    >
      {/* Cel-shadow backing */}
      <rect x="4" y="4" width="26" height="26" rx="7" fill="var(--edge)" />
      {/* Main Electric Banana comic tile */}
      <rect
        x="2"
        y="2"
        width="26"
        height="26"
        rx="7"
        fill="var(--banana)"
        stroke="var(--edge)"
        strokeWidth="2.5"
      />
      {/* Specular comic highlight */}
      <path
        d="M6 6.5H12"
        stroke="oklch(99% 0.005 90)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* 4-Point Comic Spark / Compass Star */}
      <path
        d="M15 6.5L17.4 12.6L23.5 15L17.4 17.4L15 23.5L12.6 17.4L6.5 15L12.6 12.6Z"
        fill="var(--poppy)"
        stroke="var(--edge)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Center Eye / Core */}
      <circle
        cx="15"
        cy="15"
        r="2.4"
        fill="oklch(99% 0.005 90)"
        stroke="var(--edge)"
        strokeWidth="1.6"
      />
    </svg>
  );
}

/**
 * 14-Point Comic Starburst Seal ("0 KB SENT!")
 */
export function ComicStarburstSeal() {
  return (
    <div className="comic-starburst-wrap" aria-hidden="true">
      <svg width="96" height="96" viewBox="0 0 100 100" fill="none">
        <polygon
          points="52,4 61,18 78,11 78,28 95,32 85,47 97,61 80,68 83,86 66,83 58,98 46,85 30,94 28,77 11,78 19,62 5,50 19,39 12,22 29,24 34,7 47,18"
          fill="var(--edge)"
        />
        <polygon
          points="49,2 58,16 75,9 75,26 92,30 82,45 94,59 77,66 80,84 63,81 55,96 43,83 27,92 25,75 8,76 16,60 2,48 16,37 9,20 26,22 31,5 44,16"
          fill="var(--banana)"
          stroke="var(--edge)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
      <div className="comic-starburst-text tabular">
        <span>0 KB</span>
        <small>SENT!</small>
      </div>
    </div>
  );
}
