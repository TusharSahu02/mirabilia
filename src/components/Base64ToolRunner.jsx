import { useState } from "react";
import { ArrowDownUp, FileCode2, FileUp } from "lucide-react";
import Base64EncoderRunner from "./Base64EncoderRunner";
import Base64DecoderRunner from "./Base64DecoderRunner";
import "./Base64ToolRunner.css";

export default function Base64ToolRunner() {
  const [direction, setDirection] = useState("encode");

  return (
    <div className="base64-workbench">
      <div
        className="base64-direction-tabs"
        role="tablist"
        aria-label="Base64 operation"
      >
        <button
          type="button"
          role="tab"
          aria-selected={direction === "encode"}
          className={direction === "encode" ? "is-active" : ""}
          onClick={() => setDirection("encode")}
        >
          <FileCode2 size={16} aria-hidden="true" />
          Encode
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={direction === "decode"}
          className={direction === "decode" ? "is-active" : ""}
          onClick={() => setDirection("decode")}
        >
          <FileUp size={16} aria-hidden="true" />
          Decode
        </button>
        <button
          type="button"
          className="base64-swap-direction"
          onClick={() =>
            setDirection((current) =>
              current === "encode" ? "decode" : "encode",
            )
          }
          aria-label="Switch between encode and decode"
          title="Switch direction"
        >
          <ArrowDownUp size={15} />
        </button>
      </div>
      {direction === "encode" ? (
        <Base64EncoderRunner />
      ) : (
        <Base64DecoderRunner />
      )}
    </div>
  );
}
