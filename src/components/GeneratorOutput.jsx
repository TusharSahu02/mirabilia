import { Download, RefreshCw } from "lucide-react";
import CopyButton from "./CopyButton";
import { saveTextFile } from "../utils/download";

/**
 * Read-only output textarea with Copy / Download / Clear actions.
 */
export default function GeneratorOutput({
  id,
  value,
  filename = "output.txt",
  onClear,
}) {
  return (
    <>
      <textarea
        id={id}
        className="wb-textarea"
        value={value}
        readOnly
        placeholder="Output appears here…"
        spellCheck="false"
        aria-label="Generated output"
      />
      <div className="wb-btn-group">
        <CopyButton value={value} />
        <button
          type="button"
          className="btn btn-secondary btn-sm press"
          onClick={() => saveTextFile(value, filename)}
          disabled={!value}
        >
          <Download size={14} aria-hidden="true" /> Download
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-sm press"
          onClick={onClear}
          disabled={!value}
        >
          <RefreshCw size={14} aria-hidden="true" /> Clear
        </button>
      </div>
    </>
  );
}
