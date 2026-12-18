import { useMemo, useState } from "react";
import { ArrowDownUp, Check, Clipboard, Link2, Type } from "lucide-react";
import { decodeUrl, encodeUrl } from "../utils/urlCodec";
import "./UrlToolRunner.css";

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
      {copied ? <Check size={14} /> : <Clipboard size={14} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

const modes = [
  { id: "component", label: "Component", icon: Type },
  { id: "uri", label: "Full URI", icon: Link2 },
  { id: "form", label: "Form / Query" },
];

export default function UrlToolRunner() {
  const [direction, setDirection] = useState("encode");
  const [kind, setKind] = useState("component");
  const [input, setInput] = useState("");
  const [treatPlusAsSpace, setTreatPlusAsSpace] = useState(false);

  const result = useMemo(() => {
    if (!input) return { output: "", error: "" };
    try {
      return {
        output: direction === "encode"
          ? encodeUrl(input, kind)
          : decodeUrl(input, { treatPlusAsSpace }),
        error: "",
      };
    } catch (err) {
      return {
        output: "",
        error: err instanceof Error ? err.message : "Invalid URL-encoded input.",
      };
    }
  }, [direction, input, kind, treatPlusAsSpace]);

  const { output, error } = result;

  const swap = () => {
    if (!output || error) return;
    setInput(output);
    setDirection((current) => current === "encode" ? "decode" : "encode");
  };

  const clear = () => setInput("");

  return (
    <section className="url-tool">
      <div className="url-tool-control-group">
        <span className="url-tool-control-label">Action</span>
        <div className="url-tool-tabs" role="tablist" aria-label="URL action">
          <button
            type="button"
            role="tab"
            aria-selected={direction === "encode"}
            className={direction === "encode" ? "is-active" : ""}
            onClick={() => setDirection("encode")}
          >
            Encode
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={direction === "decode"}
            className={direction === "decode" ? "is-active" : ""}
            onClick={() => setDirection("decode")}
          >
            Decode
          </button>
          <button
            type="button"
            className="url-tool-swap"
            onClick={swap}
            disabled={!output || Boolean(error)}
            aria-label="Swap input and output"
            title="Swap input and output"
          >
            <ArrowDownUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      {direction === "encode" ? (
        <div className="url-tool-control-group">
          <span className="url-tool-control-label">Encoding mode</span>
          <div className="url-tool-modes" role="tablist" aria-label="Encoding mode">
            {modes.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={kind === id}
                className={kind === id ? "is-active" : ""}
                onClick={() => setKind(id)}
              >
                {Icon && <Icon size={15} aria-hidden="true" />}
                {label}
              </button>
            ))}
          </div>
          <p className="url-tool-hint">
            {kind === "component" && "Encodes all URL syntax characters. Best for individual query values and path segments."}
            {kind === "uri" && "Preserves URL syntax characters such as /, ?, # and &. Use for complete URLs, not individual values."}
            {kind === "form" && "Uses application/x-www-form-urlencoded rules. Spaces become + and literal plus signs become %2B."}
          </p>
        </div>
      ) : (
        <div className="url-tool-decode-options">
          <label className="url-tool-checkbox">
            <input
              type="checkbox"
              checked={treatPlusAsSpace}
              onChange={(event) => setTreatPlusAsSpace(event.target.checked)}
            />
            <span>Treat + as space</span>
          </label>
          <p className="url-tool-hint">
            Decodes percent-encoded text. Enable this option for form-encoded values where + represents a space.
          </p>
        </div>
      )}

      <div className="url-tool-grid">
        <div className="wb-field">
          <label className="wb-label" htmlFor="url-tool-input">
            {direction === "encode" ? "Text or URL to encode" : "Encoded text to decode"}
            <span className="tabular">{input.length.toLocaleString()} characters</span>
          </label>
          <textarea
            id="url-tool-input"
            className="wb-textarea url-tool-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={direction === "encode" ? "Enter text or a URL…" : "Paste percent-encoded text…"}
            spellCheck="false"
            autoCapitalize="off"
            autoCorrect="off"
          />
        </div>

        <div className="wb-field">
          <div className="wb-label url-tool-output-label">
            <span>Output</span>
          </div>
          <textarea
            className="wb-textarea url-tool-output"
            value={output}
            readOnly
            placeholder={error ? "Unable to process this input." : "Your output will appear here…"}
            aria-label="URL encoded or decoded output"
            spellCheck="false"
          />
          {error && <div className="wb-status-bar wb-status-error" role="alert">{error}</div>}
        </div>
      </div>

      <div className="url-tool-footer">
        <span>{output.length.toLocaleString()} output characters</span>
        <div className="url-tool-footer-actions">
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
        <span>{error ? "Check the input and selected encoding mode." : input ? "Processed locally · Live output" : "Ready · Enter text to get started"}</span>
        <span>0 bytes sent to network</span>
      </div>
    </section>
  );
}
