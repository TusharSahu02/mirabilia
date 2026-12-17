import { useMemo, useRef, useState } from "react";
import {
  Check,
  Clipboard,
  Download,
  FileDown,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { formatBytes } from "../data/toolsCatalog";
import { decodeBase64, decodeBase64Text, detectDecodedFileType } from "../utils/base64Decode";

import "./Base64DecoderRunner.css";

function suggestedFilename(sourceName, extension) {
  const name = sourceName ? sourceName.split(/[\\/]/).pop() : "decoded-file";
  const base = name.replace(/(?:\.base64|\.b64|\.txt)+$/i, "").replace(/\.[^.]+$/, "");
  return `${base || "decoded-file"}.${extension}`;
}

function safeDownloadFilename(value, extension) {
  const withoutControls = Array.from(value).filter((character) => character.charCodeAt(0) >= 32).join("");
  const cleaned = withoutControls.trim().replace(/[<>:"/\\|?*]/g, "_").replace(/^\.+$/, "");
  if (!cleaned) return `decoded-file.${extension}`;
  return /\.[a-z0-9]{1,10}$/i.test(cleaned) ? cleaned : `${cleaned}.${extension}`;
}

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

export default function Base64DecoderRunner({ inputType: sourceMode = "text" }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [bytes, setBytes] = useState(null);
  const [mimeType, setMimeType] = useState("application/octet-stream");
  const [filename, setFilename] = useState("decoded-file");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);
  const outputRef = useRef(null);
  const fileReadJobRef = useRef(0);
  const liveDecode = useMemo(() => {
    if (sourceMode !== "text" || !input.trim()) return null;
    try {
      const result = decodeBase64(input);
      try {
        return { result, text: decodeBase64Text(result.bytes), detected: detectDecodedFileType(result.bytes, result.mimeType), notice: "" };
      } catch {
        return {
          result,
          text: "",
          detected: detectDecodedFileType(result.bytes, result.mimeType),
          notice: "This data is not valid UTF-8 text. You can still download the decoded bytes as a file.",
        };
      }
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : "Unable to decode this input.",
      };
    }
  }, [input, sourceMode]);
  const activeBytes = sourceMode === "text" ? liveDecode?.result?.bytes ?? null : bytes;
  const activeOutput = sourceMode === "text" ? liveDecode?.text ?? "" : output;
  const activeDetected = sourceMode === "text" ? liveDecode?.detected : bytes ? detectDecodedFileType(bytes, mimeType) : null;
  const activeMimeType = activeDetected?.mimeType ?? mimeType;
  const activeError = sourceMode === "text" ? liveDecode?.error ?? "" : error;
  const activeNotice = sourceMode === "text" ? liveDecode?.notice ?? "" : notice;

  const loadFile = async (file) => {
    if (!file) return;
    const jobId = ++fileReadJobRef.current;
    setSelectedFile(file);
    setError("");
    setNotice("");
    setInput("");
    setOutput("");
    setBytes(null);
    setCopied(false);
    try {
      const content = await file.text();
      if (jobId !== fileReadJobRef.current) return;
      setInput(content);
    } catch {
      if (jobId === fileReadJobRef.current) {
        setError("Unable to read this file. Choose a text file containing Base64 data.");
      }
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
      const detected = detectDecodedFileType(result.bytes, result.mimeType);
      setMimeType(detected.mimeType);
      setFilename(suggestedFilename(selectedFile?.name, detected.extension));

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
    if (activeOutput === "") return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(activeOutput);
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
    fileReadJobRef.current += 1;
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

      {sourceMode === "file" && (
        <div className="wb-field">
          <span className="wb-label">Choose a text file containing Base64</span>
          <input
            ref={fileInputRef}
            className="sr-only"
            type="file"
            accept=".txt,.b64,.base64,text/*"
            onChange={(event) => {
              loadFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
          <div
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              loadFile(event.dataTransfer.files?.[0]);
            }}
          >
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
              <span>Text files · Read locally in your browser</span>
            </button>
          </div>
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
            fileReadJobRef.current += 1;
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
        {sourceMode === "file" && (
          <button
            type="button"
            className="btn btn-primary press"
            onClick={decode}
            disabled={!input.trim()}
          >
            <RefreshCw size={15} aria-hidden="true" />
            Decode Base64
          </button>
        )}
        <button
          type="button"
          className="btn btn-secondary press"
          onClick={clearAll}
          disabled={!input && !bytes && !selectedFile}
        >
          Clear
        </button>
      </div>

      {activeError && (
        <div className="wb-status-bar wb-status-error" role="alert">
          {activeError}
        </div>
      )}
      {activeNotice && (
        <div className="wb-status-bar" role="status">
          {activeNotice}
        </div>
      )}

      <div className="base64-output-section">
        <div className="base64-output-heading">
          <div>
            <span className="wb-label">Decoded text (UTF-8)</span>
            <span className="base64-output-meta">
              {activeBytes
                ? `${formatBytes(activeBytes.byteLength)} decoded · ${activeMimeType} · .${activeDetected?.extension || "bin"}`
                : "Your decoded result will appear here"}
            </span>
          </div>
          <div className="base64-output-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm press"
              onClick={copyOutput}
              disabled={!activeBytes || activeOutput === ""}
            >
              {copied ? <Check size={14} /> : <Clipboard size={14} />}
              {copied ? "Copied" : "Copy text"}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm press"
              onClick={() =>
                activeBytes &&
                downloadBytes(
                  activeBytes,
                  safeDownloadFilename(filename, activeDetected?.extension || "bin"),
                  activeMimeType,
                )
              }
              disabled={!activeBytes}
            >
              <Download size={14} />
              Download file
            </button>
          </div>
        </div>
        <textarea
          ref={outputRef}
          className="wb-textarea base64-output"
          value={activeOutput}
          readOnly
          placeholder="Decoded UTF-8 text… Binary data can be downloaded as a file."
          aria-label="Decoded text output"
          spellCheck="false"
        />
      </div>

      {activeBytes && (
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
          {activeBytes
            ? "Decoding complete · Ready to copy or download"
            : sourceMode === "text" && input.trim()
              ? "Waiting for valid Base64 input…"
              : "Ready · No data is uploaded or stored"}
        </span>
        <span>
          <FileDown size={13} aria-hidden="true" /> 0 bytes sent to network
        </span>
      </div>
    </div>
  );
}
