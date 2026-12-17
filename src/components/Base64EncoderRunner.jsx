import { useRef, useState } from "react";
import {
  Check,
  Clipboard,
  Download,
  File,
  FileText,
  RefreshCw,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import { formatBytes } from "../data/toolsCatalog";
import { bytesToBase64 } from "../utils/base64";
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
  URL.revokeObjectURL(url);
}

export default function Base64EncoderRunner() {
  const [tab, setTab] = useState("text");
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);
  const [includeDataUrl, setIncludeDataUrl] = useState(false);
  const [output, setOutput] = useState("");
  const [hasOutput, setHasOutput] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef(null);
  const outputRef = useRef(null);

  const chooseFile = (nextFile) => {
    if (!nextFile) return;
    setFile(nextFile);
    setOutput("");
    setHasOutput(false);
    setError("");
    setProgress(0);
    setTab("file");
  };

  const encode = async () => {
    setError("");
    setOutput("");
    setHasOutput(false);
    setHasOutput(false);
    setProgress(0);
    setCopied(false);

    if (tab === "text" && input.length === 0) {
      setError("Enter some text to encode.");
      return;
    }
    if (tab === "file" && !file) {
      setError("Choose a file before encoding.");
      return;
    }

    setBusy(true);
    try {
      let bytes;
      let prefix = "";
      if (tab === "text") {
        bytes = new TextEncoder().encode(input);
      } else {
        bytes = new Uint8Array(await file.arrayBuffer());
        if (includeDataUrl) {
          prefix = `data:${file.type || "application/octet-stream"};base64,`;
        }
      }

      const encoded = await bytesToBase64(bytes, (done, total) => {
        setProgress(total === 0 ? 100 : Math.round((done / total) * 100));
      });
      setOutput(prefix + encoded);
      setHasOutput(true);
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to encode this input.",
      );
    } finally {
      setBusy(false);
    }
  };

  const copyOutput = async () => {
    if (!hasOutput) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(output);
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
    setInput("");
    setFile(null);
    setOutput("");
    setHasOutput(false);
    setError("");
    setProgress(0);
    setCopied(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const outputBytes = output ? new Blob([output]).size : 0;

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

      <div className="base64-tabs" role="tablist" aria-label="Input type">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "text"}
          className={tab === "text" ? "is-active" : ""}
          onClick={() => {
            setTab("text");
            setOutput("");
            setHasOutput(false);
            setError("");
          }}
        >
          <FileText size={16} /> Text input
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "file"}
          className={tab === "file" ? "is-active" : ""}
          onClick={() => {
            setTab("file");
            setOutput("");
            setHasOutput(false);
            setError("");
          }}
        >
          <File size={16} /> File input
        </button>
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
          <span className="wb-label">Choose a file</span>
          <input
            ref={fileInputRef}
            className="sr-only"
            type="file"
            onChange={(event) => chooseFile(event.target.files?.[0])}
          />
          <button
            type="button"
            className="base64-dropzone"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={24} aria-hidden="true" />
            <strong>
              {file ? "Choose a different file" : "Drop a file here or browse"}
            </strong>
            <span>Any file type · Processed locally in your browser</span>
          </button>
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
          <label className="base64-checkbox">
            <input
              type="checkbox"
              checked={includeDataUrl}
              onChange={(event) => {
                setIncludeDataUrl(event.target.checked);
                setOutput("");
                setHasOutput(false);
              }}
            />
            <span>
              Include data URL prefix <code>data:[mime];base64,</code>
            </span>
          </label>
        </div>
      )}

      <div className="base64-actions">
        <button
          type="button"
          className="btn btn-primary press"
          onClick={encode}
          disabled={busy || (tab === "text" ? !input : !file)}
        >
          {busy ? (
            <>
              <RefreshCw size={15} className="base64-spin" /> Encoding…
            </>
          ) : (
            "Encode to Base64"
          )}
        </button>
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

      <div className="base64-output-section">
        <div className="base64-output-heading">
          <div>
            <span className="wb-label">Base64 output</span>
            <span className="base64-output-meta">
              {hasOutput
                ? `${formatBytes(outputBytes)} · ${output.length.toLocaleString()} characters`
                : "Your encoded result will appear here"}
            </span>
          </div>
          <div className="base64-output-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm press"
              onClick={copyOutput}
              disabled={!hasOutput}
            >
              {copied ? <Check size={14} /> : <Clipboard size={14} />}
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm press"
              onClick={() =>
                saveTextFile(
                  output,
                  tab === "file"
                    ? `${file?.name || "file"}.base64.txt`
                    : "encoded.base64.txt",
                )
              }
              disabled={!hasOutput}
            >
              <Download size={14} /> Download
            </button>
          </div>
        </div>
        <textarea
          ref={outputRef}
          className="wb-textarea base64-output"
          value={output}
          readOnly
          placeholder="Base64 output…"
          aria-label="Base64 encoded output"
          spellCheck="false"
        />
      </div>

      <div className="wb-status-bar">
        <span>
          {output
            ? "Encoding complete · Ready to copy or download"
            : "Ready · No data is uploaded or stored"}
        </span>
        <span>0 bytes sent to network</span>
      </div>
    </div>
  );
}
