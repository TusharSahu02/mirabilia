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
  Compass,
} from "lucide-react";
import {
  CATEGORIES,
  DROP_FILE_TYPES,
  TOOL_MAP,
  TOTAL_TOOLS_COUNT,
  detectInputPayload,
} from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";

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
      // Fallback to inline paste textarea
    }
    setPasteMode((prev) => !prev);
  };

  const openRecommendedTool = (slug) => {
    recordToolOpen(slug, detection?.summary || null);
    navigate(`/tool/${slug}`);
  };

  return (
    <section className="hero-bench" aria-labelledby="hero-heading">
      {/* Left Architectural Stage */}
      <div className="hero-stage-left">
        <div className="hero-eyebrow-row">
          <span className="hero-vermilion-tag">
            <Compass size={12} aria-hidden="true" />
            MIRABILIA // BROWSER INSTRUMENTARIUM
          </span>
          <span className="hero-pill">
            <span className="local-dot" aria-hidden="true" />
            100% Client-Side RAM
          </span>
        </div>

        <h1 id="hero-heading" className="hero-title">
          Precision instruments.{" "}
          <span className="hero-highlight">Zero bytes leave your machine.</span>
        </h1>

        <p className="hero-lead">
          A tactile cabinet of <span className="tabular">{TOTAL_TOOLS_COUNT}</span>{" "}
          browser-local utilities across{" "}
          <span className="tabular">{CATEGORIES.length}</span> specialized
          chambers. Edit images, inspect PDFs, clean CSV &amp; JSON, test regex,
          generate keys, and convert media directly in browser memory.
        </p>

        {/* Inline Live Filter Bar */}
        <div className="hero-inline-search">
          <Search size={17} className="cmd-input-icon" aria-hidden="true" />
          <label htmlFor="mirabilia-inline-filter" className="sr-only">
            Filter instruments by name, format, or task
          </label>
          <input
            id="mirabilia-inline-filter"
            type="text"
            className="hero-inline-input"
            placeholder="Filter instruments live (e.g. JSON, EXIF, PDF, OKLCH, UUID)..."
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
              aria-label="Open full command palette"
            >
              <kbd className="kbd">⌘</kbd>
              <kbd className="kbd">K</kbd>
            </button>
          )}
        </div>

        {/* 3-Cell Architectural Telemetry Ledger */}
        <dl className="hero-telemetry-grid">
          <div className="telemetry-cell">
            <dt className="telemetry-label">Instruments</dt>
            <dd className="telemetry-value tabular">{TOTAL_TOOLS_COUNT}</dd>
          </div>
          <div className="telemetry-cell">
            <dt className="telemetry-label">Chambers</dt>
            <dd className="telemetry-value tabular">{CATEGORIES.length}</dd>
          </div>
          <div className="telemetry-cell">
            <dt className="telemetry-label">Network Egress</dt>
            <dd className="telemetry-value tabular">0 KB</dd>
          </div>
        </dl>
      </div>

      {/* Right Specimen Drop-Tray */}
      <div
        className={`specimen-tray ${isDragging ? "is-dragging" : ""}`}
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
          <span className="label">Specimen Tray · Auto-Detect</span>
          <span className="dropzone-privacy-badge">
            <ShieldCheck size={13} aria-hidden="true" />
            Local RAM only
          </span>
        </div>

        <div className="specimen-tray-well">
          <h2 className="dropzone-heading">Drop or paste any artifact</h2>
          <p className="dropzone-sub">
            Mirabilia inspects file signatures locally and routes you to the
            matching instrument.
          </p>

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
              className="btn btn-vermilion press"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={16} aria-hidden="true" />
              Select artifact
            </button>

            <button
              type="button"
              className="btn btn-secondary press"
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
                  Identify format
                </button>
              </div>
            </div>
          )}

          {detection && (
            <div className="dropzone-result" role="status" aria-live="polite">
              <div className="dropzone-result-head">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <FileCheck2 size={16} aria-hidden="true" />
                  <strong>Detected {detection.detectedType}:</strong>{" "}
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
                      Launch {t.name}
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
