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

export function CategoryIcon({ categoryId, size = 16, strokeWidth = 2.2 }) {
  const Icon = ICON_MAP[categoryId] || FileText;
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}

export function MirabiliaLogo({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="mb-logo-mark"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="7"
        fill="var(--ink)"
        stroke="var(--edge)"
        strokeWidth="1.5"
      />
      <circle
        cx="14"
        cy="14"
        r="8.5"
        stroke="var(--brass)"
        strokeWidth="1.8"
      />
      <polygon points="14,5.5 17.2,14 14,22.5 10.8,14" fill="var(--vermilion)" />
      <circle cx="14" cy="14" r="2.1" fill="var(--surface)" />
    </svg>
  );
}
