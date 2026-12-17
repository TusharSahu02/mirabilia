import { useMemo, useState } from "react";
import { ArrowDownUp, Copy, Check, Link2, Type } from "lucide-react";
import "./UrlToolRunner.css";

function CopyOutput({ value }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return <button type="button" className="btn btn-secondary btn-sm press" onClick={copy} disabled={!value}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy output"}</button>;
}

export default function UrlToolRunner() {
  const [direction, setDirection] = useState("encode");
  const [kind, setKind] = useState("component");
  const [input, setInput] = useState("Hello world! Search & filter = React + JavaScript");

  const result = useMemo(() => {
    try {
      let value;
      if (direction === "encode") {
        if (kind === "uri") value = encodeURI(input);
        else if (kind === "form") value = new URLSearchParams({ value: input }).toString().slice(6);
        else value = encodeURIComponent(input);
      } else if (kind === "form") {
        value = decodeURIComponent(input.replace(/\+/g, " "));
      } else {
        value = kind === "uri" ? decodeURI(input) : decodeURIComponent(input);
      }
      return { output: value, error: "" };
    } catch (err) {
      return { output: "", error: err instanceof Error ? err.message : "Invalid encoded input." };
    }
  }, [direction, input, kind]);
  const { output, error } = result;

  const swap = () => {
    if (!output || error) return;
    setInput(output);
    setDirection((current) => current === "encode" ? "decode" : "encode");
  };

  return <section className="url-tool">
    <div className="url-tool-tabs" role="tablist" aria-label="URL operation">
      <button type="button" role="tab" aria-selected={direction === "encode"} className={direction === "encode" ? "is-active" : ""} onClick={() => setDirection("encode")}>Encode</button>
      <button type="button" role="tab" aria-selected={direction === "decode"} className={direction === "decode" ? "is-active" : ""} onClick={() => setDirection("decode")}>Decode</button>
      <button type="button" className="url-tool-swap" onClick={swap} aria-label="Swap input and output"><ArrowDownUp size={15} /></button>
    </div>
    <div className="url-tool-modes" aria-label="Encoding mode">
      <button type="button" className={kind === "component" ? "is-active" : ""} onClick={() => setKind("component")}><Type size={14} /> Component</button>
      <button type="button" className={kind === "uri" ? "is-active" : ""} onClick={() => setKind("uri")}><Link2 size={14} /> Full URI</button>
      <button type="button" className={kind === "form" ? "is-active" : ""} onClick={() => setKind("form")}>Form / Query</button>
    </div>
    <div className="url-tool-grid">
      <div className="wb-field">
        <label className="wb-label" htmlFor="url-tool-input">{direction === "encode" ? "Text or URL to encode" : "Percent-encoded text to decode"}</label>
        <textarea id="url-tool-input" className="wb-textarea" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Enter text or a URL…" spellCheck="false" />
      </div>
      <div className="wb-field">
        <div className="wb-label url-tool-output-label"><span>Output</span><CopyOutput value={output} /></div>
        <pre className="wb-output-box url-tool-output">{output || (error ? "Unable to decode this input." : "Your output will appear here…")}</pre>
        {error && <p className="url-tool-error" role="alert">{error}</p>}
      </div>
    </div>
    <div className="url-tool-footer"><span>{input.length.toLocaleString()} input characters</span><button type="button" className="btn btn-secondary btn-sm press" onClick={() => setInput("")}>Clear</button></div>
    <p className="url-tool-hint">Processed in your browser. Component encoding is best for query values; Full URI preserves URL separators. Form mode follows query-string rules and converts spaces to +.</p>
  </section>;
}
