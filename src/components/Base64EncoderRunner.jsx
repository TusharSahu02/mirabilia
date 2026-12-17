import { useMemo, useRef, useState } from "react";
import {
  Check,
  Clipboard,
  Download,
  File,
  RefreshCw,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import { formatBytes } from "../data/toolsCatalog";
import "./Base64EncoderRunner.css";

function saveTextFile(content, filename) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function encodeTextToBase64(text, urlSafe) {
  const bytes = new TextEncoder().encode(text);
  const parts = [];
  const chunkSize = 0x6000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    const chunk = bytes.subarray(offset, Math.min(offset + chunkSize, bytes.length));
    let binary = "";
    for (let index = 0; index < chunk.length; index += 1) {
      binary += String.fromCharCode(chunk[index]);
    }
    parts.push(btoa(binary));
  }
  let encoded = parts.join("");
  if (urlSafe) encoded = encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  return encoded;
}

export default function Base64EncoderRunner({ inputType: tab = "text" }) {
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);
  const [format, setFormat] = useState("base64");
  const [output, setOutput] = useState("");
  const [hasOutput, setHasOutput] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef(null);
  const outputRef = useRef(null);
  const encodeJobRef = useRef(0);
  const liveTextOutput = useMemo(() => {
    if (tab !== "text" || !input.length) return "";
    const encoded = encodeTextToBase64(input, format === "base64url");
    return format === "data-url" ? `data:text/plain;charset=utf-8;base64,${encoded}` : encoded;
  }, [input, tab, format]);
  const displayedOutput = tab === "text" ? liveTextOutput : output;
  const displayedHasOutput = tab === "text" ? input.length > 0 : hasOutput;
  const originalBytes = tab === "text" ? new TextEncoder().encode(input).length : file?.size ?? 0;
  const encodedPayload = displayedOutput.includes(",") && format === "data-url"
    ? displayedOutput.slice(displayedOutput.indexOf(",") + 1)
    : displayedOutput;
  const encodedBytes = displayedHasOutput ? new Blob([encodedPayload]).size : 0;
  const sizeIncrease = originalBytes > 0 && displayedHasOutput
    ? Math.round(((encodedBytes - originalBytes) / originalBytes) * 100)
    : null;

  const encodeFile = async (selectedFile, outputFormat = format) => {
    const jobId = ++encodeJobRef.current;
    setBusy(true);
    setError("");
    setOutput("");
    setHasOutput(false);
    setProgress(0);
    setCopied(false);

    try {
      const chunkSize = 768 * 1024; // divisible by three, so chunks concatenate without padding gaps
      const parts = [];
      const total = selectedFile.size;

      for (let offset = 0; offset < total; offset += chunkSize) {
        if (jobId !== encodeJobRef.current) return;
        const end = Math.min(offset + chunkSize, total);
        const buffer = await selectedFile.slice(offset, end).arrayBuffer();
        const chunk = new Uint8Array(buffer);
        let binary = "";
        for (let index = 0; index < chunk.length; index += 1) {
          binary += String.fromCharCode(chunk[index]);
        }
        parts.push(btoa(binary));
        setProgress(Math.round((end / total) * 100));
        // Yield to the browser so progress, input and cancellation stay responsive.
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      if (jobId !== encodeJobRef.current) return;
      let encoded = parts.join("");
      if (outputFormat === "base64url") {
        encoded = encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
      }
      const prefix = outputFormat === "data-url"
        ? `data:${selectedFile.type || "application/octet-stream"};base64,`
        : "";
      setOutput(prefix + encoded);
      setHasOutput(true);
      setProgress(100);
    } catch (err) {
      if (jobId === encodeJobRef.current) {
        setError(err instanceof Error ? err.message : "Unable to encode this file.");
      }
    } finally {
      if (jobId === encodeJobRef.current) setBusy(false);
    }
  };

  const chooseFile = (nextFile) => {
    if (!nextFile) return;
    setFile(nextFile);
    encodeFile(nextFile);
  };

  const copyOutput = async () => {
    if (!displayedHasOutput) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(displayedOutput);
      } else {
        outputRef.current?.focus();
        outputRef.current?.select();
        const copiedSuccessfully = document.execCommand("copy");
        if (!copiedSuccessfully)
          throw new Error("Clipboard access is unavailable.");
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError(
        "Clipboard access was blocked. Select the output and copy it manually.",
      );
    }
  };

  const clearAll = () => {
    encodeJobRef.current += 1;
    setBusy(false);
    setInput("");
    setFile(null);
    setOutput("");
    setHasOutput(false);
    setError("");
    setProgress(0);
    setCopied(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div
      className="base64-tool"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        chooseFile(event.dataTransfer.files?.[0]);
      }}
    >
      <div className="base64-privacy-note">
        <ShieldCheck size={17} aria-hidden="true" />
        <span>
          Your content never leaves this device. Encoding happens entirely in
          your browser.
        </span>
      </div>

      {tab === "text" ? (
        <div className="wb-field">
          <label className="wb-label" htmlFor="base64-text-input">
            Text to encode{" "}
            <span className="tabular">
              {input.length.toLocaleString()} characters
            </span>
          </label>
          <textarea
            id="base64-text-input"
            className="wb-textarea base64-input"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              setOutput("");
              setHasOutput(false);
              setError("");
            }}
            placeholder="Type or paste text here… Unicode, accents and emoji are supported."
            spellCheck="false"
          />
          <p className="base64-helper">
            UTF-8 encoding · Supports any language and emoji
          </p>
        </div>
      ) : (
        <div className="wb-field">
          {!file && <span className="wb-label">Choose a file</span>}
          <input
            ref={fileInputRef}
            className="sr-only"
            type="file"
            onChange={(event) => {
              chooseFile(event.target.files?.[0]);
              // Allow selecting the same file again without removing it first.
              event.target.value = "";
            }}
          />
          {!file && (
            <>
              <button
                type="button"
                className="base64-dropzone"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={24} aria-hidden="true" />
                <strong>Drop a file here or browse</strong>
                <span>Any file type · Processed locally in your browser</span>
              </button>
              <p className="base64-helper">Encoding starts automatically when you select a file. Progress updates as each chunk is processed.</p>
            </>
          )}
          {file && (
            <div className="base64-file-card">
              <div className="base64-file-icon">
                <File size={20} />
              </div>
              <div className="base64-file-info">
                <strong>{file.name}</strong>
                <span>
                  {formatBytes(file.size)}
                  {file.type ? ` · ${file.type}` : ""}
                </span>
              </div>
              <button
                type="button"
                className="base64-icon-button"
                aria-label="Remove selected file"
                onClick={() => {
                  encodeJobRef.current += 1;
                  setBusy(false);
                  setFile(null);
                  setOutput("");
                  setHasOutput(false);
                  setError("");
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
              >
                <X size={17} />
              </button>
            </div>
          )}

        </div>
      )}

      <div className="base64-format-selector">
        <span className="wb-label">Output format</span>
        <div className="base64-tabs" role="tablist" aria-label="Base64 output format">
          {[
            { id: "base64", label: "Base64", description: "Standard encoding" },
            { id: "data-url", label: "Data URL", description: "Includes MIME type prefix" },
            { id: "base64url", label: "Base64URL", description: "URL-safe, no padding" },
          ].map((option) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={format === option.id}
              className={format === option.id ? "is-active" : ""}
              onClick={() => {
                setFormat(option.id);
                setCopied(false);
                if (file && tab === "file") encodeFile(file, option.id);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className="base64-helper">
          {format === "base64" && "Standard Base64 with +, / and padding."}
          {format === "data-url" && "Adds a data:[mime];base64, prefix so the result can be used directly as a data URL."}
          {format === "base64url" && "URL-safe Base64 uses - and _ instead of + and /, and removes padding."}
        </p>
      </div>

      <div className="base64-actions">
        <button
          type="button"
          className="btn btn-secondary press"
          onClick={clearAll}
          disabled={busy}
        >
          <RefreshCw size={14} /> Clear
        </button>
        {busy && <span className="base64-progress-label">{progress}%</span>}
      </div>

      {busy && (
        <div
          className="base64-progress"
          role="progressbar"
          aria-label="Encoding progress"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={progress}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
      )}
      {error && (
        <div className="wb-status-bar wb-status-error" role="alert">
          {error}
        </div>
      )}

      {displayedHasOutput && (
        <div className="base64-stats-grid" aria-label="Encoding size details">
          <div><span>Original size</span><strong>{formatBytes(originalBytes)}</strong></div>
          <div><span>Encoded payload</span><strong>{formatBytes(encodedBytes)}</strong></div>
          <div><span>Size increase</span><strong>{sizeIncrease === null ? "—" : `+${sizeIncrease}%`}</strong></div>
        </div>
      )}

      <div className="base64-output-section">
        <div className="base64-output-heading">
          <div>
            <span className="wb-label">Base64 output</span>
            <span className="base64-output-meta">
              {displayedHasOutput
                ? `${formatBytes(new Blob([displayedOutput]).size)} · ${displayedOutput.length.toLocaleString()} characters`
                : "Your encoded result will appear here"}
            </span>
          </div>
          <div className="base64-output-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm press"
              onClick={copyOutput}
              disabled={!displayedHasOutput}
            >
              {copied ? <Check size={14} /> : <Clipboard size={14} />}
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm press"
              onClick={() =>
                saveTextFile(
                  displayedOutput,
                  tab === "file"
                    ? `${file?.name || "file"}.base64.txt`
                    : "encoded.base64.txt",
                )
              }
              disabled={!displayedHasOutput}
            >
              <Download size={14} /> Download
            </button>
          </div>
        </div>
        <textarea
          ref={outputRef}
          className="wb-textarea base64-output"
          value={displayedOutput}
          readOnly
          placeholder="Base64 output…"
          aria-label="Base64 encoded output"
          spellCheck="false"
        />
      </div>

      <div className="wb-status-bar">
        <span>
          {displayedHasOutput
            ? "Encoding complete · Ready to copy or download"
            : "Ready · No data is uploaded or stored"}
        </span>
        <span>0 bytes sent to network</span>
      </div>
    </div>
  );
}
