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
        name: "Pasted text",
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
        {/* Hero arch artwork slot */}
        <div className="hero-arch-window" aria-hidden="true">
          <img
            src="/hero-arch.webp"
            alt=""
            className="hero-arch-img"
            loading="eager"
            decoding="async"
          />
        </div>

        {/* Crisp paper drop-tray card docked cleanly below the arch scene */}
        <div className="hero-drop-card">
          <h2 className="hero-drop-title">Drop a file or paste text</h2>
          <p className="hero-drop-sub">
            Bytes are inspected locally to suggest a matching tool.
          </p>

          <div className="dropzone-format-chips" aria-label="Supported formats">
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
