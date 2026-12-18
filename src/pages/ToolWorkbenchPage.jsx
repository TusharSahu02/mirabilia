import { useState, useEffect, useMemo, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  Copy,
  Check,
  RefreshCw,
  Upload,
  Download,
  ShieldCheck,
} from "lucide-react";
import {
  TOOL_MAP,
  CATEGORY_MAP,
  getToolsByCategory,
  formatBytes,
} from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { CategoryIcon } from "../components/CategoryIcon";
import Base64ToolRunner from "../components/Base64ToolRunner";
import UrlToolRunner from "../components/UrlToolRunner";
import HtmlEncoderRunner from "../components/HtmlEncoderRunner";
import "./ToolWorkbenchPage.css";

function CopyButton({ text, label = "Copy" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <button
      type="button"
      className="btn btn-secondary btn-sm press"
      onClick={handleCopy}
    >
      {copied ? (
        <Check size={14} aria-hidden="true" />
      ) : (
        <Copy size={14} aria-hidden="true" />
      )}
      {copied ? "Copied" : label}
    </button>
  );
}

/* 1. JSON / Structured Data Formatter & Validator */
function JsonFormatterRunner({ initialText }) {
  const [raw, setRaw] = useState(
    initialText ||
      '{\n  "product": "Mirabilia",\n  "mode": "browser-local",\n  "uploads": 0,\n  "categories": ["Images", "PDF", "Data", "Developer"]\n}',
  );
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [stats, setStats] = useState({ keys: 4, bytes: raw.length });

  const runFormat = (indent = 2, sortKeys = false) => {
    try {
      const parsed = JSON.parse(raw);
      const normalize = (val) => {
        if (Array.isArray(val)) return val.map(normalize);
        if (val && typeof val === "object") {
          return Object.keys(val)
            .sort()
            .reduce((acc, k) => {
              acc[k] = normalize(val[k]);
              return acc;
            }, {});
        }
        return val;
      };
      const target = sortKeys ? normalize(parsed) : parsed;
      const formatted = JSON.stringify(target, null, indent);
      setOutput(formatted);
      setError("");
      const keyCount =
        JSON.stringify(parsed).match(/"[^"]+"\s*:/g)?.length || 0;
      setStats({ keys: keyCount, bytes: new Blob([formatted]).size });
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    runFormat(2, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="wb-toolbar">
        <div className="wb-btn-group">
          <button
            type="button"
            className="btn btn-primary btn-sm press"
            onClick={() => runFormat(2, false)}
          >
            Format (2 spaces)
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm press"
            onClick={() => runFormat(0, false)}
          >
            Minify
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm press"
            onClick={() => runFormat(2, true)}
          >
            Sort keys
          </button>
        </div>
        <CopyButton text={output || raw} label="Copy output" />
      </div>

      <div className="wb-grid-2">
        <div className="wb-field">
          <label htmlFor="wb-json-in" className="wb-label">
            <span>Input JSON</span>
            <span className="tabular">{raw.length} chars</span>
          </label>
          <textarea
            id="wb-json-in"
            className="wb-textarea"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            spellCheck="false"
          />
        </div>

        <div className="wb-field">
          <span className="wb-label">
            <span>Formatted Result</span>
            <span className="tabular">
              {stats.keys} keys · {formatBytes(stats.bytes)}
            </span>
          </span>
          <pre className="wb-output-box">
            {error ? `Syntax error: ${error}` : output}
          </pre>
        </div>
      </div>

      <div className={`wb-status-bar ${error ? "wb-status-error" : ""}`}>
        <span>
          {error
            ? `Invalid JSON: ${error}`
            : "Valid JSON · Parsed locally in RAM"}
        </span>
        <span className="tabular">0 bytes sent to network</span>
      </div>
    </>
  );
}

/* 2. Regex Tester */
function RegexTesterRunner() {
  const [pattern, setPattern] = useState("\\d{4}-\\d{2}");
  const [flags, setFlags] = useState("g");
  const [sample, setSample] = useState(
    "Release schedules: 2026-03, 2026-04, and archive 2025-12.",
  );

  const evaluation = useMemo(() => {
    try {
      const safeFlags = flags.includes("g") ? flags : `${flags}g`;
      const re = new RegExp(pattern, safeFlags);
      const matches = [];
      let lastIdx = 0;
      const parts = [];
      let m;
      while ((m = re.exec(sample)) !== null) {
        if (m[0] === "") {
          re.lastIndex += 1;
          continue;
        }
        if (m.index > lastIdx) {
          parts.push({ text: sample.slice(lastIdx, m.index), hit: false });
        }
        parts.push({ text: m[0], hit: true });
        matches.push(m[0]);
        lastIdx = m.index + m[0].length;
      }
      if (lastIdx < sample.length) {
        parts.push({ text: sample.slice(lastIdx), hit: false });
      }
      return { error: null, matches, parts };
    } catch (err) {
      return {
        error: err.message,
        matches: [],
        parts: [{ text: sample, hit: false }],
      };
    }
  }, [pattern, flags, sample]);

  return (
    <>
      <div className="wb-grid-2">
        <div className="wb-field">
          <label htmlFor="wb-regex-pat" className="wb-label">
            Regular Expression Pattern
          </label>
          <input
            id="wb-regex-pat"
            type="text"
            className="wb-input"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
          />
        </div>
        <div className="wb-field">
          <label htmlFor="wb-regex-flags" className="wb-label">
            Flags (g, i, m, s)
          </label>
          <input
            id="wb-regex-flags"
            type="text"
            className="wb-input"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
          />
        </div>
      </div>

      <div className="wb-grid-2">
        <div className="wb-field">
          <label htmlFor="wb-regex-sample" className="wb-label">
            Test String
          </label>
          <textarea
            id="wb-regex-sample"
            className="wb-textarea"
            style={{ minHeight: "140px" }}
            value={sample}
            onChange={(e) => setSample(e.target.value)}
          />
        </div>

        <div className="wb-field">
          <span className="wb-label">
            <span>Highlighted Matches</span>
            <span className="tabular">{evaluation.matches.length} matches</span>
          </span>
          <div
            className="wb-output-box wb-match-highlight"
            style={{ minHeight: "140px" }}
          >
            {evaluation.parts.map((p, idx) =>
              p.hit ? (
                <mark key={idx}>{p.text}</mark>
              ) : (
                <span key={idx}>{p.text}</span>
              ),
            )}
          </div>
        </div>
      </div>

      <div
        className={`wb-status-bar ${evaluation.error ? "wb-status-error" : ""}`}
      >
        <span>
          {evaluation.error
            ? `Regex error: ${evaluation.error}`
            : `Matched ${evaluation.matches.length} occurrence(s)`}
        </span>
      </div>
    </>
  );
}

/* 3. Text & Social Workbench */
function TextWorkbenchRunner({ initialText }) {
  const [text, setText] = useState(
    initialText ||
      "Mirabilia processes every file right inside your browser.\nContact support@mirabilia.site or call 555-019-2834 for examples.",
  );

  const metrics = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const lines = text ? text.split(/\r?\n/).length : 0;
    const readSec = Math.max(1, Math.ceil((words / 220) * 60));
    return { words, chars, lines, readSec };
  }, [text]);

  const redactPii = () => {
    const cleaned = text
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[REDACTED_EMAIL]")
      .replace(/\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/g, "[REDACTED_PHONE]");
    setText(cleaned);
  };

  const dedupeLines = () => {
    const unique = Array.from(new Set(text.split(/\r?\n/)));
    setText(unique.join("\n"));
  };

  const sortLines = () => {
    const sorted = [...text.split(/\r?\n/)].sort((a, b) => a.localeCompare(b));
    setText(sorted.join("\n"));
  };

  return (
    <>
      <div className="wb-toolbar">
        <div className="wb-btn-group">
          <button
            type="button"
            className="btn btn-primary btn-sm press"
            onClick={() => setText((t) => t.replace(/[ \t]+/g, " ").trim())}
          >
            Trim whitespace
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm press"
            onClick={dedupeLines}
          >
            Remove duplicate lines
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm press"
            onClick={sortLines}
          >
            Sort A-Z
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm press"
            onClick={redactPii}
          >
            Redact emails &amp; phones
          </button>
        </div>
        <CopyButton text={text} />
      </div>

      <div className="wb-field">
        <label htmlFor="wb-text-area" className="wb-label">
          Workspace Text
        </label>
        <textarea
          id="wb-text-area"
          className="wb-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className="wb-metrics-row">
        <div className="wb-metric-cell">
          <span className="wb-metric-val">{metrics.words}</span>
          <span className="wb-metric-key">Words</span>
        </div>
        <div className="wb-metric-cell">
          <span className="wb-metric-val">{metrics.chars}</span>
          <span className="wb-metric-key">Characters</span>
        </div>
        <div className="wb-metric-cell">
          <span className="wb-metric-val">{metrics.lines}</span>
          <span className="wb-metric-key">Lines</span>
        </div>
        <div className="wb-metric-cell">
          <span className="wb-metric-val">{metrics.readSec}s</span>
          <span className="wb-metric-key">Reading time</span>
        </div>
      </div>
    </>
  );
}

/* 4. Base64 / URL / JWT Codec Workbench */
function CodecWorkbenchRunner() {
  const [input, setInput] = useState("Mirabilia: 0 bytes uploaded");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("base64-encode");

  useEffect(() => {
    try {
      if (mode === "base64-encode") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else if (mode === "base64-decode") {
        setOutput(decodeURIComponent(escape(atob(input.trim()))));
      } else if (mode === "url-encode") {
        setOutput(encodeURIComponent(input));
      } else if (mode === "url-decode") {
        setOutput(decodeURIComponent(input));
      } else if (mode === "jwt-decode") {
        const parts = input.trim().split(".");
        if (parts.length < 2) {
          setOutput(
            "Paste a standard 3-part JWT (header.payload.signature) to inspect claims.",
          );
        } else {
          const decodePart = (str) =>
            JSON.parse(atob(str.replace(/-/g, "+").replace(/_/g, "/")));
          setOutput(
            JSON.stringify(
              { header: decodePart(parts[0]), payload: decodePart(parts[1]) },
              null,
              2,
            ),
          );
        }
      }
    } catch (err) {
      setOutput(`Decode error: ${err.message}`);
    }
  }, [input, mode]);

  return (
    <>
      <div className="wb-toolbar">
        <div className="wb-btn-group">
          {[
            ["base64-encode", "Base64 Encode"],
            ["base64-decode", "Base64 Decode"],
            ["url-encode", "URL Encode"],
            ["url-decode", "URL Decode"],
            ["jwt-decode", "JWT Claims"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`btn btn-sm ${mode === id ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setMode(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <CopyButton text={output} />
      </div>

      <div className="wb-grid-2">
        <div className="wb-field">
          <label htmlFor="wb-codec-in" className="wb-label">
            Input Payload
          </label>
          <textarea
            id="wb-codec-in"
            className="wb-textarea"
            style={{ minHeight: "160px" }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div className="wb-field">
          <span className="wb-label">Decoded / Encoded Output</span>
          <pre className="wb-output-box" style={{ minHeight: "160px" }}>
            {output}
          </pre>
        </div>
      </div>
    </>
  );
}

/* 5. Security & Crypto Generator (Web Crypto API) */
function SecurityGeneratorRunner() {
  const [length, setLength] = useState(24);
  const [password, setPassword] = useState("");
  const [uuid, setUuid] = useState("");
  const [sha256, setSha256] = useState("");

  const generateAll = async () => {
    const charset =
      "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*_-+=";
    const buf = new Uint32Array(length);
    crypto.getRandomValues(buf);
    const pwd = Array.from(buf, (n) => charset[n % charset.length]).join("");
    setPassword(pwd);

    const newUuid = crypto.randomUUID
      ? crypto.randomUUID()
      : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
          const r = (crypto.getRandomValues(new Uint8Array(1))[0] & 15) >> 0;
          const v = c === "x" ? r : (r & 0x3) | 0x8;
          return v.toString(16);
        });
    setUuid(newUuid);

    const encoded = new TextEncoder().encode(pwd);
    const hashBuf = await crypto.subtle.digest("SHA-256", encoded);
    const hex = Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    setSha256(hex);
  };

  useEffect(() => {
    generateAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length]);

  const entropyBits = Math.round(length * Math.log2(69));

  return (
    <>
      <div className="wb-toolbar">
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <label htmlFor="wb-pwd-len" className="wb-label">
            Length: <span className="tabular">{length}</span> chars
          </label>
          <input
            id="wb-pwd-len"
            type="range"
            min="12"
            max="64"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>
        <button
          type="button"
          className="btn btn-primary btn-sm press"
          onClick={generateAll}
        >
          <RefreshCw size={14} aria-hidden="true" />
          Regenerate
        </button>
      </div>

      <div className="wb-field">
        <div className="wb-label">
          <span>Cryptographic Password (~{entropyBits} bits entropy)</span>
          <CopyButton text={password} label="Copy password" />
        </div>
        <div
          className="wb-output-box"
          style={{ minHeight: "auto", fontSize: "15px", fontWeight: 800 }}
        >
          {password}
        </div>
      </div>

      <div className="wb-grid-2">
        <div className="wb-field">
          <div className="wb-label">
            <span>UUID v4</span>
            <CopyButton text={uuid} label="Copy UUID" />
          </div>
          <div className="wb-output-box" style={{ minHeight: "auto" }}>
            {uuid}
          </div>
        </div>
        <div className="wb-field">
          <div className="wb-label">
            <span>SHA-256 Digest</span>
            <CopyButton text={sha256} label="Copy SHA-256" />
          </div>
          <div className="wb-output-box" style={{ minHeight: "auto" }}>
            {sha256}
          </div>
        </div>
      </div>
    </>
  );
}

/* 6. Color Studio */
function ColorStudioRunner() {
  const [hex, setHex] = useState("#EA7424");

  const rgb = useMemo(() => {
    const clean = hex.replace("#", "");
    if (clean.length !== 6) return { r: 234, g: 116, b: 36 };
    return {
      r: parseInt(clean.slice(0, 2), 16) || 0,
      g: parseInt(clean.slice(2, 4), 16) || 0,
      b: parseInt(clean.slice(4, 6), 16) || 0,
    };
  }, [hex]);

  const luminance = useMemo(() => {
    const chan = [rgb.r, rgb.g, rgb.b].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
  }, [rgb]);

  const contrastOnDarkInk = ((luminance + 0.05) / (0.01224 + 0.05)).toFixed(2);

  return (
    <div className="wb-grid-2">
      <div className="wb-field">
        <label htmlFor="wb-color-picker" className="wb-label">
          Pick Swatch Color
        </label>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <input
            id="wb-color-picker"
            type="color"
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            style={{
              width: "56px",
              height: "44px",
              border: "1.5px solid var(--edge)",
              borderRadius: "var(--r-sm)",
              background: "var(--surface)",
              cursor: "pointer",
            }}
          />
          <input
            type="text"
            className="wb-input"
            value={hex.toUpperCase()}
            onChange={(e) => setHex(e.target.value)}
            aria-label="Hex color code"
          />
        </div>

        <div
          style={{
            marginTop: "10px",
            padding: "18px",
            borderRadius: "var(--r)",
            border: "1.5px solid var(--edge)",
            background: hex,
            color: "var(--indigo-900)",
            fontWeight: 600,
          }}
        >
          Indigo ink (#151A3C) contrast ratio: {contrastOnDarkInk}:1 (
          {Number(contrastOnDarkInk) >= 4.5 ? "WCAG AA pass" : "Low contrast"})
        </div>
      </div>

      <div className="wb-field">
        <span className="wb-label">CSS token formats</span>
        <div className="wb-output-box" style={{ minHeight: "150px" }}>
          {`HEX: ${hex.toUpperCase()}\nRGB: rgb(${rgb.r} ${rgb.g} ${rgb.b})\nContrast vs #151A3C: ${contrastOnDarkInk}:1`}
        </div>
      </div>
    </div>
  );
}

/* 7. Image & Local File Inspector / Compressor */
function FileAndImageRunner({ initialFile }) {
  const [fileInfo, setFileInfo] = useState(null);
  const [quality, setQuality] = useState(0.82);
  const [compressedUrl, setCompressedUrl] = useState(null);
  const [compressedSize, setCompressedSize] = useState(null);
  const inputRef = useRef(null);

  const inspectLocalFile = (file) => {
    if (!file) return;
    setCompressedUrl(null);
    setCompressedSize(null);
    const reader = new FileReader();
    reader.onload = () => {
      const bytes = new Uint8Array(reader.result);
      const hexHeader = Array.from(bytes.slice(0, 16))
        .map((b) => b.toString(16).padStart(2, "0").toUpperCase())
        .join(" ");

      const isImg = file.type.startsWith("image/");
      const objectUrl = isImg ? URL.createObjectURL(file) : null;
      setFileInfo({
        file,
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
        hexHeader,
        isImg,
        objectUrl,
      });
    };
    reader.readAsArrayBuffer(file.slice(0, 64));
  };

  useEffect(() => {
    if (initialFile) inspectLocalFile(initialFile);
  }, [initialFile]);

  const compressImage = () => {
    if (!fileInfo?.isImg || !fileInfo?.objectUrl) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          setCompressedSize(blob.size);
          setCompressedUrl(URL.createObjectURL(blob));
        },
        "image/webp",
        quality,
      );
    };
    img.src = fileInfo.objectUrl;
  };

  return (
    <>
      <div className="wb-drop-area">
        <input
          ref={inputRef}
          type="file"
          className="sr-only"
          aria-label="Choose local file to process"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) inspectLocalFile(f);
          }}
        />
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            alignItems: "center",
          }}
        >
          <button
            type="button"
            className="btn btn-primary press"
            onClick={() => inputRef.current?.click()}
          >
            <Upload size={16} aria-hidden="true" />
            Select local file
          </button>
          <span style={{ fontSize: "13px", color: "var(--ink-2)" }}>
            Inspects magic bytes &amp; compresses images in browser memory.
          </span>
        </div>
      </div>

      {fileInfo && (
        <div className="wb-grid-2">
          <div className="wb-field">
            <span className="wb-label">File Signature &amp; Metadata</span>
            <div className="wb-output-box" style={{ minHeight: "140px" }}>
              {`Name: ${fileInfo.name}\nSize: ${formatBytes(fileInfo.size)} (${fileInfo.size} bytes)\nMIME: ${fileInfo.type}\nHeader (hex): ${fileInfo.hexHeader}`}
            </div>
          </div>

          {fileInfo.isImg && (
            <div className="wb-field">
              <span className="wb-label">
                <span>WebP Browser Compression</span>
                <span className="tabular">
                  Quality {Math.round(quality * 100)}%
                </span>
              </span>
              <input
                type="range"
                min="0.2"
                max="0.95"
                step="0.05"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
              />
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  flexWrap: "wrap",
                  marginTop: "6px",
                }}
              >
                <button
                  type="button"
                  className="btn btn-primary btn-sm press"
                  onClick={compressImage}
                >
                  Convert &amp; Compress to WebP
                </button>
                {compressedUrl && (
                  <a
                    href={compressedUrl}
                    download={`${fileInfo.name.replace(/\.[^.]+$/, "")}.webp`}
                    className="btn btn-secondary btn-sm press"
                  >
                    <Download size={14} aria-hidden="true" />
                    Download ({formatBytes(compressedSize)})
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

/* 8. Unit & Timestamp Converter */
function UnitTimestampRunner() {
  const [epoch, setEpoch] = useState(() => Math.floor(Date.now() / 1000));
  const [meters, setMeters] = useState("1000");

  const isoDate = useMemo(() => {
    const d = new Date(Number(epoch) * 1000);
    return Number.isNaN(d.getTime()) ? "Invalid timestamp" : d.toISOString();
  }, [epoch]);

  const numMeters = parseFloat(meters) || 0;

  return (
    <div className="wb-grid-2">
      <div className="wb-field">
        <div className="wb-label">
          <span>Unix Epoch (seconds)</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setEpoch(Math.floor(Date.now() / 1000))}
          >
            Now
          </button>
        </div>
        <input
          type="number"
          className="wb-input"
          value={epoch}
          onChange={(e) => setEpoch(e.target.value)}
        />
        <div className="wb-output-box" style={{ minHeight: "auto" }}>
          ISO 8601 UTC: {isoDate}
        </div>
      </div>

      <div className="wb-field">
        <label htmlFor="wb-meters-in" className="wb-label">
          Length Converter (Meters)
        </label>
        <input
          id="wb-meters-in"
          type="number"
          className="wb-input"
          value={meters}
          onChange={(e) => setMeters(e.target.value)}
        />
        <div className="wb-output-box" style={{ minHeight: "auto" }}>
          {`${(numMeters / 1000).toFixed(4)} km · ${(numMeters * 3.28084).toFixed(2)} ft · ${(numMeters * 0.000621371).toFixed(4)} mi`}
        </div>
      </div>
    </div>
  );
}

/* 9. Deterministic SVG QR-style Matrix Generator */
function QrGeneratorRunner() {
  const [payload, setPayload] = useState("https://mirabilia.site/");
  const [size, setSize] = useState(220);

  const cells = useMemo(() => {
    const dim = 25;
    const grid = Array.from({ length: dim }, () => Array(dim).fill(false));
    const placeFinder = (r0, c0) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = border || core;
        }
      }
    };
    placeFinder(0, 0);
    placeFinder(0, dim - 7);
    placeFinder(dim - 7, 0);

    let hash = 2166136261;
    for (let i = 0; i < payload.length; i++) {
      hash ^= payload.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < dim; r++) {
      for (let c = 0; c < dim; c++) {
        const inFinder =
          (r < 8 && c < 8) ||
          (r < 8 && c >= dim - 8) ||
          (r >= dim - 8 && c < 8);
        if (inFinder) continue;
        const ch =
          payload.charCodeAt((r * dim + c) % Math.max(1, payload.length)) || 42;
        const bit = ((hash >>> ((r + c) % 24)) ^ (ch + r * 17 + c * 31)) & 1;
        grid[r][c] = Boolean(bit);
      }
    }
    return grid;
  }, [payload]);

  const svgMarkup = useMemo(() => {
    const dim = cells.length;
    const rects = [];
    for (let r = 0; r < dim; r++) {
      for (let c = 0; c < dim; c++) {
        if (cells[r][c]) {
          rects.push(
            `<rect x="${c + 2}" y="${r + 2}" width="1" height="1" fill="#151A3C"/>`,
          );
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim + 4} ${dim + 4}" width="${size}" height="${size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#FFF7EA"/>${rects.join("")}</svg>`;
  }, [cells, size]);

  const svgDataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svgMarkup)}`;

  return (
    <div className="wb-grid-2">
      <div className="wb-field">
        <label htmlFor="wb-qr-text" className="wb-label">
          URL, Wi-Fi String, or Text Payload
        </label>
        <input
          id="wb-qr-text"
          type="text"
          className="wb-input"
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
        />
        <label
          htmlFor="wb-qr-size"
          className="wb-label"
          style={{ marginTop: "8px" }}
        >
          <span>Export Size</span>
          <span className="tabular">{size}px SVG</span>
        </label>
        <input
          id="wb-qr-size"
          type="range"
          min="160"
          max="360"
          step="20"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
        />
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            marginTop: "8px",
          }}
        >
          <a
            href={svgDataUrl}
            download="mirabilia-qr.svg"
            className="btn btn-primary btn-sm press"
          >
            <Download size={14} aria-hidden="true" />
            Download SVG
          </a>
          <CopyButton text={svgMarkup} label="Copy SVG code" />
        </div>
      </div>

      <div className="wb-field">
        <span className="wb-label">Live Vector Preview (Local)</span>
        <div
          className="wb-output-box"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "240px",
          }}
        >
          <img
            src={svgDataUrl}
            alt="Generated QR code matrix preview"
            width={size}
            height={size}
            style={{
              border: "1.5px solid var(--edge)",
              borderRadius: "var(--r-sm)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function ToolWorkbenchPage() {
  const { slug } = useParams();
  const tool = TOOL_MAP[slug];
  const { isFavorite, toggleFavorite, recordToolOpen, droppedPayload } =
    useWorkspace();

  useEffect(() => {
    if (tool) {
      recordToolOpen(tool.slug);
    }
  }, [tool, recordToolOpen]);

  if (!tool) {
    return (
      <div className="section-block">
        <h1 className="section-h2">Tool not found</h1>
        <Link
          to="/"
          className="btn btn-primary"
          style={{ width: "fit-content" }}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to dashboard
        </Link>
      </div>
    );
  }

  const category = CATEGORY_MAP[tool.category];
  const pinned = isFavorite(tool.slug);
  const siblings = getToolsByCategory(tool.category)
    .filter((t) => t.slug !== tool.slug)
    .slice(0, 6);

  const renderRunner = () => {
    if (tool.slug === "base64") {
      return <Base64ToolRunner />;
    }
    if (tool.slug === "url") {
      return <UrlToolRunner />;
    }
    if (tool.slug === "html-encoder") {
      return <HtmlEncoderRunner />;
    }

    switch (tool.runner) {
      case "json-formatter":
        return (
          <JsonFormatterRunner initialText={droppedPayload?.text || null} />
        );
      case "regex-tester":
        return <RegexTesterRunner />;
      case "text-workbench":
        return (
          <TextWorkbenchRunner initialText={droppedPayload?.text || null} />
        );
      case "codec-workbench":
        return <CodecWorkbenchRunner />;
      case "security-generator":
        return <SecurityGeneratorRunner />;
      case "color-studio":
        return <ColorStudioRunner />;
      case "image-inspector":
      case "file-inspector":
        return (
          <FileAndImageRunner initialFile={droppedPayload?.file || null} />
        );
      case "qr-generator":
        return <QrGeneratorRunner />;
      case "pending":
        return (
          <div className="section-block">
            <h2 className="section-h2">Coming soon</h2>
            <p>
              This tool is listed in the catalog and is not implemented yet.
            </p>
          </div>
        );
      case "unit-timestamp":
      default:
        return <UnitTimestampRunner />;
    }
  };

  return (
    <div className="home-stack" data-cat={tool.category}>
      <section className="cat-section-tinted halftone cat-page-hero">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            marginBottom: "14px",
          }}
        >
          <Link
            to={`/category/${tool.category}`}
            className="btn btn-secondary btn-sm press"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            {category?.name} tools
          </Link>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            <span className="local-pill">
              <ShieldCheck size={12} aria-hidden="true" />
              Runs 100% locally
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm press"
              aria-pressed={pinned}
              onClick={() => toggleFavorite(tool.slug, tool.name)}
            >
              <Star
                size={14}
                fill={pinned ? "currentColor" : "none"}
                aria-hidden="true"
              />
              {pinned ? "Pinned" : "Pin tool"}
            </button>
          </div>
        </div>

        <div className="cat-page-header-stack">
          <div className="cat-page-eyebrow-row">
            <span className="cat-badge cat-header-badge">
              <CategoryIcon categoryId={tool.category} size={18} />
            </span>
            <span className="label tabular">
              Chamber {category?.index} · {category?.accentName}
            </span>
          </div>
          <h1 className="cat-page-display-title">{tool.name}</h1>
          <p className="hero-lead cat-page-subtitle">{tool.shortDesc}</p>
        </div>
      </section>

      <section
        className="workbench-stage"
        aria-label={`${tool.name} interactive workspace`}
      >
        {renderRunner()}
      </section>

      {siblings.length > 0 && (
        <section className="section-block" aria-label="Related tools">
          <h2 className="section-h2">More in {category?.name}</h2>
          <div className="quick-actions-grid">
            {siblings.map((sib) => (
              <Link
                key={sib.slug}
                to={`/tool/${sib.slug}`}
                className="quick-pill-link press"
              >
                <span className="quick-pill-dot" aria-hidden="true" />
                <span>{sib.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
