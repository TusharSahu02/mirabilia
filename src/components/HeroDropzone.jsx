import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, ClipboardPaste, Search, FileCheck2, X } from "lucide-react";
import {
  CATEGORIES,
  DROP_FILE_TYPES,
  TOOL_MAP,
  TOTAL_TOOLS_COUNT,
  detectInputPayload,
} from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";

const VISIBLE_CHIP_COUNT = 5;

export default function HeroDropzone({ inlineQuery, onInlineQueryChange }) {
  const { setCommandOpen, setDroppedPayload, recordToolOpen, commandOpen } =
    useWorkspace();
  const [isDragging, setIsDragging] = useState(false);
  const [detection, setDetection] = useState(null);
  const [pasteMode, setPasteMode] = useState(false);
  const [pasteDraft, setPasteDraft] = useState("");
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const visibleFormats = DROP_FILE_TYPES.slice(0, VISIBLE_CHIP_COUNT);
  const extraFormats = DROP_FILE_TYPES.slice(VISIBLE_CHIP_COUNT);
  const extraFormatTitle = extraFormats.map((ft) => ft.label).join(", ");

  const processFile = useCallback(
    (file) => {
      if (!file) return;
      const result = detectInputPayload({ file });
      setDetection(result);
      setDroppedPayload({
        kind: "file",
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        detectedType: result?.detectedType || "File",
      });
    },
    [setDroppedPayload],
  );

  const processPastedText = useCallback(
    (text) => {
      if (!text || !text.trim()) return;
      const result = detectInputPayload({ pastedText: text });
      setDetection(result);
      setDroppedPayload({
        kind: "text",
        text,
        name: "Pasted text",
        detectedType: result?.detectedType || "Text",
      });
      setPasteMode(false);
    },
    [setDroppedPayload],
  );

  useEffect(() => {
    const onWindowPaste = (e) => {
      if (commandOpen) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const items = e.clipboardData?.items;
      if (items) {
        for (const item of items) {
          if (item.kind === "file") {
            const pastedFile = item.getAsFile();
            if (pastedFile) {
              e.preventDefault();
              processFile(pastedFile);
              return;
            }
          }
        }
      }
      const text = e.clipboardData?.getData("text/plain");
      if (text && text.trim()) {
        e.preventDefault();
        processPastedText(text);
      }
    };

    window.addEventListener("paste", onWindowPaste);
    return () => window.removeEventListener("paste", onWindowPaste);
  }, [commandOpen, processFile, processPastedText]);

  const handlePasteButton = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const clip = await navigator.clipboard.readText();
        if (clip && clip.trim()) {
          processPastedText(clip);
          return;
        }
      }
    } catch {
      // Fallback to inline paste box
    }
    setPasteMode((prev) => !prev);
  };

  const openRecommendedTool = (slug) => {
    recordToolOpen(slug, detection?.summary || null);
    navigate(`/tool/${slug}`);
  };

  return (
    <section className="hero-asymmetric" aria-labelledby="hero-heading">
      {/* Left 7 columns — Calm open sky zone */}
      <div className="hero-calm-zone">
        <p className="hero-kicker">Browser-local utility studio</p>

        <h1 id="hero-heading" className="hero-title">
          Everyday tools that stay inside your browser tab.
        </h1>

        <p className="hero-lead">
          Mirabilia gathers <span className="tabular">{TOTAL_TOOLS_COUNT}</span>{" "}
          client-side tools across{" "}
          <span className="tabular">{CATEGORIES.length}</span> categories. Edit
          images, merge PDFs, clean CSV and JSON, test regex, and convert media
          with nothing uploaded.
        </p>

        {/* Live inline search field */}
        <div className="hero-search-group">
          <label
            htmlFor="mirabilia-inline-filter"
            className="hero-search-label"
          >
            Search tools by name or format
          </label>
          <div className="hero-search-bar">
            <Search
              size={20}
              strokeWidth={1.75}
              className="hero-search-icon"
              aria-hidden="true"
            />
            <input
              id="mirabilia-inline-filter"
              type="text"
              className="sandhya-input hero-search-input"
              placeholder="Try JSON, EXIF, PDF, OKLCH, or UUID"
              value={inlineQuery}
              onChange={(e) => onInlineQueryChange(e.target.value)}
            />
            {inlineQuery ? (
              <button
                type="button"
                className="btn btn-outline btn-sm hero-search-action"
                onClick={() => onInlineQueryChange("")}
              >
                Clear
              </button>
            ) : (
              <button
                type="button"
                className="hero-kbd-trigger"
                onClick={() => setCommandOpen(true)}
                aria-label="Open command search (Command K)"
              >
                <kbd className="kbd">⌘</kbd>
                <kbd className="kbd">K</kbd>
              </button>
            )}
          </div>
        </div>

        {/* Quiet typographic stat strip */}
        <dl className="hero-stats-row">
          <div className="hero-stat">
            <dt className="hero-stat-label">Tools ready</dt>
            <dd className="hero-stat-value tabular">{TOTAL_TOOLS_COUNT}</dd>
          </div>
          <div className="hero-stat">
            <dt className="hero-stat-label">Categories</dt>
            <dd className="hero-stat-value tabular">{CATEGORIES.length}</dd>
          </div>
          <div className="hero-stat">
            <dt className="hero-stat-label">Data uploaded</dt>
            <dd className="hero-stat-value tabular">0 KB</dd>
          </div>
        </dl>
      </div>

      {/* Right 5 columns — Uncovered pointed-ogee arch illustration + docked drop tray */}
      <div
        className={`hero-arch-scene ${isDragging ? "is-dragging" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer?.files?.[0];
          if (file) processFile(file);
        }}
      >
        {/* Pointed ogee arch window showing full ghat sunset, sun, temple spires, boat & diyas */}
        <div className="hero-arch-window" aria-hidden="true">
          <svg
            className="hero-ogee-svg"
            viewBox="0 0 420 264"
            preserveAspectRatio="xMidYMax slice"
            fill="none"
          >
            <defs>
              <linearGradient id="sandhya-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D9682B" />
                <stop offset="38%" stopColor="#EE914E" />
                <stop offset="72%" stopColor="#FABA70" />
                <stop offset="100%" stopColor="#FDE3B8" />
              </linearGradient>
              <pattern
                id="sandhya-dots"
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(28)"
              >
                <circle
                  cx="2"
                  cy="2"
                  r="0.95"
                  fill="#171E3F"
                  fillOpacity="0.16"
                />
              </pattern>
              <clipPath id="sandhya-ogee-clip">
                <path d="M16 264V132C16 74 110 42 210 8c100 34 194 66 194 124v132Z" />
              </clipPath>
            </defs>

            <g clipPath="url(#sandhya-ogee-clip)">
              {/* Dusk sky */}
              <rect x="0" y="0" width="420" height="264" fill="url(#sandhya-sky)" />

              {/* Rising saffron sun low on the horizon */}
              <g className="hero-sun-group animate-sunrise">
                <circle cx="130" cy="184" r="56" fill="#EC7420" opacity="0.24" />
                <circle
                  cx="130"
                  cy="184"
                  r="44"
                  fill="#EC7420"
                  stroke="#171E3F"
                  strokeWidth="1.5"
                />
              </g>

              {/* Distant horizon treeline + temple spires (Varanasi silhouette) */}
              <path
                d="M16 198v-14l14-3 12 4 14-6 18 5 16-4 14 7 18-3 14 4 14-5 12 5 14-4 14 6 14-12 12 6 12-4 10-8 10 8v-36l10-14 8-28 8 28 10 14v12l12-4v-28l12-16 10-38 10 38 12 16v30l18-10 22 6 20-8v52Z"
                fill="#171E3F"
              />
              {/* Tiny saffron temple flags */}
              <path d="M294 106v-18l16 5-16 4" fill="#EC7420" stroke="#171E3F" strokeWidth="1" />
              <path d="M338 78v-20l18 5-18 5" fill="#EC7420" stroke="#171E3F" strokeWidth="1" />

              {/* Stepped ghat edge */}
              <path
                d="M236 198h168v6H226v6h178v6H216v6h188v6H206v6h198v-36Z"
                fill="#1E254B"
              />
              <path
                d="M242 204h162M232 210h172M222 216h182"
                stroke="#FABA70"
                strokeOpacity="0.32"
                strokeWidth="1"
              />

              {/* River band */}
              <rect x="0" y="198" width="420" height="66" fill="#1E254B" />

              {/* Warm amber sun reflection ripples */}
              <g fill="#FABA70">
                <rect x="82" y="206" width="96" height="3" rx="1.5" opacity="0.72" />
                <rect x="94" y="214" width="72" height="2.5" rx="1.25" opacity="0.58" />
                <rect x="104" y="222" width="52" height="2.5" rx="1.25" opacity="0.45" />
                <rect x="114" y="230" width="32" height="2" rx="1" opacity="0.34" />
                <rect x="98" y="239" width="60" height="2" rx="1" opacity="0.22" />
                <rect x="118" y="248" width="24" height="2" rx="1" opacity="0.18" />
              </g>

              {/* Lone boatman silhouette above the waterline */}
              <g transform="translate(64, 168)" fill="#171E3F">
                <circle cx="52" cy="11" r="6" />
                <path d="M47 18h10l5 16H42Z" />
                <path d="M8 34h88c-6 11-18 17-44 17S14 45 8 34Z" />
                <path
                  d="M2 47 42 28"
                  stroke="#171E3F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </g>

              {/* Floating diyas with gentle flame flicker */}
              <g className="animate-flicker" style={{ transformOrigin: "268px 232px" }}>
                <path
                  d="M254 236h28c0 6-6 11-14 11s-14-5-14-11Z"
                  fill="#EC7420"
                  stroke="#FFF8EC"
                  strokeWidth="1.2"
                />
                <path
                  d="M268 221c3.5 4.5 4.2 7.5 0 11.5-4.2-4-3.5-7 0-11.5Z"
                  fill="#FFF8EC"
                />
                <rect x="259" y="250" width="18" height="2" rx="1" fill="#FABA70" opacity="0.55" />
              </g>
              <g
                className="animate-flicker"
                style={{ transformOrigin: "318px 226px", animationDelay: "1.1s" }}
              >
                <path
                  d="M306 230h24c0 5-5.2 9.5-12 9.5S306 235 306 230Z"
                  fill="#EC7420"
                  stroke="#FFF8EC"
                  strokeWidth="1.2"
                />
                <path
                  d="M318 217c3 4 3.6 6.4 0 10-3.6-3.6-3-6 0-10Z"
                  fill="#FFF8EC"
                />
                <rect x="311" y="242" width="14" height="2" rx="1" fill="#FABA70" opacity="0.48" />
              </g>
              <g
                className="animate-flicker"
                style={{ transformOrigin: "362px 240px", animationDelay: "0.5s" }}
              >
                <path
                  d="M352 243h20c0 4.2-4.4 7.8-10 7.8s-10-3.6-10-7.8Z"
                  fill="#EC7420"
                  stroke="#FFF8EC"
                  strokeWidth="1.1"
                />
                <path
                  d="M362 232c2.5 3.4 3 5.4 0 8.5-3-3.1-2.5-5.1 0-8.5Z"
                  fill="#FFF8EC"
                />
              </g>

              {/* Rotated 28deg riso halftone screen over the whole illustration */}
              <rect x="0" y="0" width="420" height="264" fill="url(#sandhya-dots)" />
            </g>

            {/* Razor-sharp pointed ogee arch ink frame */}
            <path
              d="M16 264V132C16 74 110 42 210 8c100 34 194 66 194 124v132"
              stroke="#171E3F"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Crisp paper drop-tray card docked cleanly below the arch scene */}
        <div className="hero-drop-card">
          <h2 className="hero-drop-title">Drop a file or paste text</h2>
          <p className="hero-drop-sub">
            Bytes are inspected locally to suggest a matching tool.
          </p>

          <div
            className="dropzone-format-chips"
            aria-label="Supported formats"
          >
            {visibleFormats.map((ft) => (
              <span
                key={ft.id}
                data-cat={ft.category}
                className="drop-format-chip"
              >
                <span className="drop-format-dot" aria-hidden="true" />
                {ft.label}
              </span>
            ))}
            {extraFormats.length > 0 && (
              <span className="drop-format-more" title={extraFormatTitle}>
                +{extraFormats.length} more
              </span>
            )}
          </div>

          <div className="dropzone-actions">
            <input
              ref={fileInputRef}
              type="file"
              className="sr-only"
              aria-label="Choose a local file to inspect"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) processFile(file);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={18} strokeWidth={1.75} aria-hidden="true" />
              Choose file
            </button>

            <button
              type="button"
              className="btn btn-outline"
              onClick={handlePasteButton}
            >
              <ClipboardPaste size={18} strokeWidth={1.75} aria-hidden="true" />
              Paste
            </button>
          </div>

          {pasteMode && (
            <div className="dropzone-paste-box">
              <label htmlFor="drop-paste-area" className="sr-only">
                Paste JSON, CSV, SVG, or text
              </label>
              <textarea
                id="drop-paste-area"
                rows={3}
                className="dropzone-paste-textarea"
                placeholder="Paste JSON, CSV rows, SVG markup, or plain text"
                value={pasteDraft}
                onChange={(e) => setPasteDraft(e.target.value)}
              />
              <div className="dropzone-paste-actions">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setPasteMode(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-secondary-ink btn-sm"
                  onClick={() => processPastedText(pasteDraft)}
                >
                  Detect format
                </button>
              </div>
            </div>
          )}

          {detection && (
            <div className="dropzone-result" role="status" aria-live="polite">
              <div className="dropzone-result-head">
                <span className="dropzone-result-meta">
                  <FileCheck2 size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    <strong>Detected {detection.detectedType}:</strong>{" "}
                    {detection.summary}
                  </span>
                </span>
                <button
                  type="button"
                  className="dropzone-result-clear"
                  aria-label="Clear detected file"
                  onClick={() => {
                    setDetection(null);
                    setDroppedPayload(null);
                  }}
                >
                  <X size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
              <div className="dropzone-result-tools">
                {(detection.typeSpec?.recommendedSlugs || []).map((slug) => {
                  const t = TOOL_MAP[slug];
                  if (!t) return null;
                  return (
                    <button
                      key={slug}
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => openRecommendedTool(slug)}
                    >
                      Open {t.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
