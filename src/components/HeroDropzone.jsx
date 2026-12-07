import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Upload,
  ClipboardPaste,
  ShieldCheck,
  Search,
  ArrowRight,
  FileCheck2,
  X,
  Sparkles,
} from "lucide-react";
import {
  CATEGORIES,
  DROP_FILE_TYPES,
  TOOL_MAP,
  TOTAL_TOOLS_COUNT,
  detectInputPayload,
} from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { ComicStarburstSeal } from "./CategoryIcon";

export default function HeroDropzone({ inlineQuery, onInlineQueryChange }) {
  const { setCommandOpen, setDroppedPayload, recordToolOpen, commandOpen } =
    useWorkspace();
  const [isDragging, setIsDragging] = useState(false);
  const [detection, setDetection] = useState(null);
  const [pasteMode, setPasteMode] = useState(false);
  const [pasteDraft, setPasteDraft] = useState("");
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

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
    [setDroppedPayload]
  );

  const processPastedText = useCallback(
    (text) => {
      if (!text || !text.trim()) return;
      const result = detectInputPayload({ pastedText: text });
      setDetection(result);
      setDroppedPayload({
        kind: "text",
        text,
        name: "Pasted specimen",
        detectedType: result?.detectedType || "Text",
      });
      setPasteMode(false);
    },
    [setDroppedPayload]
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
    <section className="hero-bench" aria-labelledby="hero-heading">
      {/* Left Comic Splash Panel */}
      <div className="comic-splash-panel halftone">
        <div className="hero-eyebrow-row">
          <span className="comic-stamp comic-stamp-poppy">
            <Sparkles size={12} aria-hidden="true" />
            ISSUE #01 · MIRABILIA STUDIO
          </span>
          <span className="local-pill">
            <span className="local-dot" aria-hidden="true" />
            100% Browser-Local
          </span>
        </div>

        <div className="hero-headline-stage">
          <h1 id="hero-heading" className="hero-title">
            Pocket-sized{" "}
            <span className="hero-comic-mark">super-tools.</span> Zero cloud
            uploads.
          </h1>
          <ComicStarburstSeal />
        </div>

        <p className="hero-lead">
          Welcome to <strong>Mirabilia</strong>: a cel-shaded studio of{" "}
          <span className="tabular">{TOTAL_TOOLS_COUNT}</span> browser-local
          utilities across <span className="tabular">{CATEGORIES.length}</span>{" "}
          chambers. Edit photos, merge PDFs, clean CSV &amp; JSON, test regex,
          generate keys, and convert media right in your tab.
        </p>

        {/* Comic Caption Live Filter */}
        <div className="hero-inline-search">
          <Search size={18} className="cmd-input-icon" aria-hidden="true" />
          <label htmlFor="mirabilia-inline-filter" className="sr-only">
            Filter tools by name, format, or action
          </label>
          <input
            id="mirabilia-inline-filter"
            type="text"
            className="hero-inline-input"
            placeholder="Find a tool fast (JSON, EXIF, PDF, OKLCH, UUID)..."
            value={inlineQuery}
            onChange={(e) => onInlineQueryChange(e.target.value)}
          />
          {inlineQuery ? (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onInlineQueryChange("")}
            >
              Reset
            </button>
          ) : (
            <button
              type="button"
              className="hero-kbd-trigger"
              onClick={() => setCommandOpen(true)}
              aria-label="Open Command-K palette"
            >
              <kbd className="kbd">⌘</kbd>
              <kbd className="kbd">K</kbd>
            </button>
          )}
        </div>

        {/* 3-Panel Color-Blocked Comic Stats */}
        <dl className="hero-telemetry-grid">
          <div className="telemetry-cell is-banana">
            <dt className="telemetry-label">Total Tools</dt>
            <dd className="telemetry-value tabular">{TOTAL_TOOLS_COUNT}</dd>
          </div>
          <div className="telemetry-cell is-sky">
            <dt className="telemetry-label">Chambers</dt>
            <dd className="telemetry-value tabular">{CATEGORIES.length}</dd>
          </div>
          <div className="telemetry-cell is-mint">
            <dt className="telemetry-label">Uploaded</dt>
            <dd className="telemetry-value tabular">0 KB</dd>
          </div>
        </dl>
      </div>

      {/* Right Comic Drop-Tray Panel */}
      <div
        className={`comic-drop-panel ${isDragging ? "is-dragging" : ""}`}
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
        <div className="specimen-tray-tab">
          <span className="comic-stamp comic-stamp-sky">DROP PANEL</span>
          <span className="local-pill">
            <ShieldCheck size={13} aria-hidden="true" />
            RAM Only
          </span>
        </div>

        <div className="speech-bubble">
          Drop or paste any file below, and I&apos;ll sniff its bytes locally
          and open the right tool!
        </div>

        <div className="specimen-tray-well halftone-pop">
          <h2 className="dropzone-heading">Drop anything here!</h2>

          <div className="dropzone-format-chips" aria-label="Supported artifact types">
            {DROP_FILE_TYPES.map((ft) => (
              <span key={ft.id} data-cat={ft.category} className="drop-format-chip">
                <span className="drop-format-dot" aria-hidden="true" />
                {ft.label}
              </span>
            ))}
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
              className="btn btn-poppy press"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={16} aria-hidden="true" />
              Choose file
            </button>

            <button
              type="button"
              className="btn btn-primary press"
              onClick={handlePasteButton}
            >
              <ClipboardPaste size={16} aria-hidden="true" />
              Paste
              <kbd className="kbd">⌘V</kbd>
            </button>
          </div>

          {pasteMode && (
            <div className="dropzone-paste-box">
              <label htmlFor="drop-paste-area" className="sr-only">
                Paste JSON, CSV, SVG, or text snippet
              </label>
              <textarea
                id="drop-paste-area"
                rows={3}
                className="dropzone-paste-textarea"
                placeholder="Paste JSON, CSV rows, SVG markup, or text..."
                value={pasteDraft}
                onChange={(e) => setPasteDraft(e.target.value)}
              />
              <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setPasteMode(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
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
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <FileCheck2 size={16} aria-hidden="true" />
                  <strong>Sniffed {detection.detectedType}:</strong>{" "}
                  <span className="dropzone-result-name">{detection.summary}</span>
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
                  <X size={14} aria-hidden="true" />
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
                      data-cat={t.category}
                      className="drop-rec-btn press"
                      onClick={() => openRecommendedTool(slug)}
                    >
                      Open {t.name}
                      <ArrowRight size={13} aria-hidden="true" />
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
