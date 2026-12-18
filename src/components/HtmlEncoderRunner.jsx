import { useMemo, useState } from "react";
import { Check, Clipboard } from "lucide-react";
import { decodeHtml, encodeHtml } from "../utils/htmlCodec";
import "./HtmlEncoderRunner.css";

function CopyOutput({ value }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!value) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const temporary = document.createElement("textarea");
        temporary.value = value;
        temporary.style.position = "fixed";
        temporary.style.opacity = "0";
        document.body.appendChild(temporary);
        temporary.select();
        const successful = document.execCommand("copy");
        temporary.remove();
        if (!successful) throw new Error("Clipboard unavailable");
      }

      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className="btn btn-secondary btn-sm press"
      onClick={copy}
      disabled={!value}
    >
      {copied ? <Check size={14} aria-hidden="true" /> : <Clipboard size={14} aria-hidden="true" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function HtmlEncoderRunner() {
  const [direction, setDirection] = useState("encode");
  const [input, setInput] = useState("");
  const [encodeNonAscii, setEncodeNonAscii] = useState(false);
  const [useHex, setUseHex] = useState(false);

  const output = useMemo(() => {
    if (!input) return "";
    return direction === "encode"
      ? encodeHtml(input, { encodeNonAscii, useHex })
      : decodeHtml(input);
  }, [direction, input, encodeNonAscii, useHex]);

  const clear = () => setInput("");

  return (
    <section className="html-tool">
      <div className="html-tool-control-group">
        <span className="html-tool-control-label">Action</span>
        <div className="html-tool-tabs" role="tablist" aria-label="HTML encoder and decoder">
          <button
            type="button"
            role="tab"
            aria-selected={direction === "encode"}
            className={direction === "encode" ? "is-active" : ""}
            onClick={() => setDirection("encode")}
          >
            HTML Encoder
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={direction === "decode"}
            className={direction === "decode" ? "is-active" : ""}
            onClick={() => setDirection("decode")}
          >
            HTML Decoder
          </button>
        </div>
      </div>

      {direction === "encode" && (
        <div className="html-tool-options">
          <label className="html-tool-checkbox">
            <input
              type="checkbox"
              checked={encodeNonAscii}
              onChange={(event) => setEncodeNonAscii(event.target.checked)}
            />
            <span>Encode non-ASCII characters</span>
          </label>
          {encodeNonAscii && (
            <label className="html-tool-checkbox">
              <input
                type="checkbox"
                checked={useHex}
                onChange={(event) => setUseHex(event.target.checked)}
              />
              <span>Use hexadecimal entities</span>
            </label>
          )}
          <p className="html-tool-hint">
            Escapes &, &lt;, &gt;, double quotes and apostrophes. Non-ASCII encoding is optional.
          </p>
        </div>
      )}

      <div className="html-tool-grid">
        <div className="wb-field">
          <label className="wb-label" htmlFor="html-tool-input">
            {direction === "encode" ? "Text to encode" : "HTML entities to decode"}
            <span className="tabular">{input.length.toLocaleString()} characters</span>
          </label>
          <textarea
            id="html-tool-input"
            className="wb-textarea html-tool-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={direction === "encode" ? "Enter text containing HTML special characters…" : "Paste HTML entities to decode…"}
            spellCheck="false"
            autoCapitalize="off"
            autoCorrect="off"
          />
        </div>

        <div className="wb-field">
          <div className="wb-label html-tool-output-label">
            <span>Output</span>
          </div>
          <textarea
            className="wb-textarea html-tool-output"
            value={output}
            readOnly
            placeholder="Your output will appear here…"
            aria-label="HTML encoded or decoded output"
            spellCheck="false"
          />
        </div>
      </div>

      <div className="html-tool-footer">
        <span>{output.length.toLocaleString()} output characters</span>
        <div className="html-tool-footer-actions">
          <CopyOutput value={output} />
          <button
            type="button"
            className="btn btn-secondary btn-sm press"
            onClick={clear}
            disabled={!input}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="wb-status-bar">
        <span>{input ? "Processed locally · Live output" : "Ready · Enter text to get started"}</span>
        <span>0 bytes sent to network</span>
      </div>
    </section>
  );
}
