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
import { BoatSilhouette, DiyaIcon } from "./CategoryIcon";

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

        {/* Live inline search field (Sandhya Section 9.2) */}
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

        {/* Quiet typographic stat strip (Section 9.6 — no neon boxed counters) */}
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

      {/* Right 5 columns — Dense pointed-arch dusk scene + drop-tray */}
      <div
        className={`hero-arch-scene halftone-coarse ${isDragging ? "is-dragging" : ""}`}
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
        {/* Single memorable orchestrated element: rising saffron sun */}
        <div className="hero-sky-stage" aria-hidden="true">
          <div className="hero-sun-disc halftone-coarse animate-sunrise" />
          <div className="hero-ghat-horizon">
            <svg
              viewBox="0 0 420 64"
              preserveAspectRatio="none"
              className="hero-ghat-steps-svg"
            >
              <path
                d="M0 64V38h44V28h56v12h38V18h26V10h12V2h4v8h12v14h42v12h54V26h62v14h70v24Z"
                fill="#1E2450"
              />
            </svg>
            <div className="hero-river-band">
              <BoatSilhouette className="hero-boat" />
              <div className="hero-diya-pair">
                <DiyaIcon size={24} className="animate-flicker" />
                <DiyaIcon
                  size={18}
                  className="animate-flicker"
                  style={{ animationDelay: "1.1s" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Crisp paper drop-tray card anchored in the arch */}
        <div className="hero-drop-card">
          <h2 className="hero-drop-title">Drop a file or paste text</h2>
          <p className="hero-drop-sub">
            Bytes are inspected locally to suggest a matching tool.
          </p>

          <div className="dropzone-format-chips" aria-label="Supported formats">
            {DROP_FILE_TYPES.map((ft) => (
              <span
                key={ft.id}
                data-cat={ft.category}
                className="drop-format-chip"
              >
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
