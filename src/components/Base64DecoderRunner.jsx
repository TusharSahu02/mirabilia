import { useRef, useState } from "react";
import {
  Check,
  Clipboard,
  Download,
  FileDown,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { formatBytes } from "../data/toolsCatalog";
import { decodeBase64, decodeBase64Text } from "../utils/base64Decode";
import "./Base64DecoderRunner.css";

function downloadBytes(bytes, filename, mimeType) {
  const blob = new Blob([bytes], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Base64DecoderRunner() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [bytes, setBytes] = useState(null);
  const [mimeType, setMimeType] = useState("application/octet-stream");
  const [filename, setFilename] = useState("decoded-file");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);
  const [sourceMode, setSourceMode] = useState("text");
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);
  const outputRef = useRef(null);

  const loadFile = async (file) => {
    if (!file) return;
    setSelectedFile(file);
    setError("");
    setNotice("");
    try {
      const content = await file.text();
      setInput(content);
      setOutput("");
      setBytes(null);
    } catch {
      setError(
        "Unable to read this file. Choose a text file containing Base64 data.",
      );
    }
  };

  const decode = () => {
    setError("");
    setNotice("");
    setOutput("");
    setBytes(null);
    setCopied(false);

    try {
      const result = decodeBase64(input);
      setBytes(result.bytes);
      setMimeType(result.mimeType);
      setFilename((current) =>
        current === "decoded-file" &&
        result.mimeType !== "application/octet-stream"
          ? `decoded-file.${result.mimeType.split("/")[1]?.split("+")[0] || "bin"}`
          : current,
      );

      try {
        setOutput(decodeBase64Text(result.bytes));
      } catch {
        setNotice(
          "This data is not valid UTF-8 text. You can still download the decoded bytes as a file.",
        );
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to decode this input.",
      );
    }
  };

  const copyOutput = async () => {
    if (output === "") return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(output);
      } else {
        outputRef.current?.focus();
        outputRef.current?.select();
        if (!document.execCommand("copy"))
          throw new Error("Clipboard unavailable");
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError(
        "Clipboard access was blocked. Select the decoded text and copy it manually.",
      );
    }
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
    setBytes(null);
    setMimeType("application/octet-stream");
    setFilename("decoded-file");
    setSelectedFile(null);
    setError("");
    setNotice("");
    setCopied(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="base64-tool base64-decoder">
      <div className="base64-privacy-note">
        <ShieldCheck size={17} aria-hidden="true" />
        <span>
          Decode Base64 locally. Your input and files never leave this device.
        </span>
      </div>

      <div
        className="base64-tabs"
        role="tablist"
        aria-label="Decode input type"
      >
        <button
          type="button"
          role="tab"
          aria-selected={sourceMode === "text"}
          className={sourceMode === "text" ? "is-active" : ""}
          onClick={() => setSourceMode("text")}
        >
          Text input
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={sourceMode === "file"}
          className={sourceMode === "file" ? "is-active" : ""}
          onClick={() => setSourceMode("file")}
        >
          File input
        </button>
      </div>

      {sourceMode === "file" && (
        <div className="wb-field">
          <span className="wb-label">Choose a text file containing Base64</span>
          <input
            ref={fileInputRef}
            className="sr-only"
            type="file"
            accept=".txt,.b64,.base64,text/plain"
            onChange={(event) => loadFile(event.target.files?.[0])}
          />
          <button
            type="button"
            className="base64-dropzone"
            onClick={() => fileInputRef.current?.click()}
          >
            <FileDown size={24} aria-hidden="true" />
            <strong>
              {selectedFile
                ? "Choose a different file"
                : "Drop a Base64 text file here or browse"}
            </strong>
            <span>TXT, B64 or BASE64 · Read locally in your browser</span>
          </button>
          {selectedFile && (
            <div className="base64-file-card">
              <div className="base64-file-icon">
                <FileDown size={20} />
              </div>
              <div className="base64-file-info">
                <strong>{selectedFile.name}</strong>
                <span>{formatBytes(selectedFile.size)}</span>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="wb-field">
        <label className="wb-label" htmlFor="base64-decoder-input">
          Base64 input
          <span className="tabular">
            {input.length.toLocaleString()} characters
          </span>
        </label>
        <textarea
          id="base64-decoder-input"
          className="wb-textarea base64-input"
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            setOutput("");
            setBytes(null);
            setError("");
            setNotice("");
          }}
          placeholder={
            "Paste Base64 here…\nSupports standard Base64, Base64URL, whitespace and data URLs."
          }
          spellCheck="false"
          autoCapitalize="off"
          autoCorrect="off"
        />
        <p className="base64-helper">
          Whitespace is ignored · Missing trailing padding is repaired · Data
          URL prefixes are detected
        </p>
      </div>

      <div className="base64-actions">
        <button
          type="button"
          className="btn btn-primary press"
          onClick={decode}
          disabled={!input.trim()}
        >
          <RefreshCw size={15} aria-hidden="true" />
          Decode Base64
        </button>
        <button
          type="button"
          className="btn btn-secondary press"
          onClick={clearAll}
          disabled={!input && !bytes}
        >
          Clear
        </button>
      </div>

      {error && (
        <div className="wb-status-bar wb-status-error" role="alert">
          {error}
        </div>
      )}
      {notice && (
        <div className="wb-status-bar" role="status">
          {notice}
        </div>
      )}

      <div className="base64-output-section">
        <div className="base64-output-heading">
          <div>
            <span className="wb-label">Decoded text (UTF-8)</span>
            <span className="base64-output-meta">
              {bytes
                ? `${formatBytes(bytes.byteLength)} decoded · ${mimeType}`
                : "Your decoded result will appear here"}
            </span>
          </div>
          <div className="base64-output-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm press"
              onClick={copyOutput}
              disabled={!bytes || output === ""}
            >
              {copied ? <Check size={14} /> : <Clipboard size={14} />}
              {copied ? "Copied" : "Copy text"}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm press"
              onClick={() =>
                bytes &&
                downloadBytes(
                  bytes,
                  filename.trim() || "decoded-file",
                  mimeType,
                )
              }
              disabled={!bytes}
            >
              <Download size={14} />
              Download file
            </button>
          </div>
        </div>
        <textarea
          ref={outputRef}
          className="wb-textarea base64-output"
          value={output}
          readOnly
          placeholder="Decoded UTF-8 text… Binary data can be downloaded as a file."
          aria-label="Decoded text output"
          spellCheck="false"
        />
      </div>

      {bytes && (
        <div className="wb-field">
          <label className="wb-label" htmlFor="base64-decoder-filename">
            Download filename
          </label>
          <input
            id="base64-decoder-filename"
            className="wb-input"
            value={filename}
            onChange={(event) => setFilename(event.target.value)}
            maxLength={180}
          />
        </div>
      )}

      <div className="wb-status-bar">
        <span>
          {bytes
            ? "Decoding complete · Ready to copy or download"
            : "Ready · No data is uploaded or stored"}
        </span>
        <span>
          <FileDown size={13} aria-hidden="true" /> 0 bytes sent to network
        </span>
      </div>
    </div>
  );
}
