import { useState } from "react";
import { File, FileCode2, FileText, FileUp } from "lucide-react";
import Base64EncoderRunner from "./Base64EncoderRunner";
import Base64DecoderRunner from "./Base64DecoderRunner";
import "./Base64ToolRunner.css";

export default function Base64ToolRunner() {
  const [inputType, setInputType] = useState("text");
  const [direction, setDirection] = useState("encode");

  return (
    <div className="base64-workbench">
      <div className="base64-control-group">
        <span className="base64-control-label">Input type</span>
        <div className="base64-direction-tabs" role="tablist" aria-label="Input type">
          <button type="button" role="tab" aria-selected={inputType === "text"} className={inputType === "text" ? "is-active" : ""} onClick={() => setInputType("text")}>
            <FileText size={16} aria-hidden="true" /> Text
          </button>
          <button type="button" role="tab" aria-selected={inputType === "file"} className={inputType === "file" ? "is-active" : ""} onClick={() => setInputType("file")}>
            <File size={16} aria-hidden="true" /> File
          </button>
        </div>
      </div>

      <div className="base64-control-group">
        <span className="base64-control-label">Action</span>
        <div className="base64-direction-tabs" role="tablist" aria-label="Base64 action">
          <button type="button" role="tab" aria-selected={direction === "encode"} className={direction === "encode" ? "is-active" : ""} onClick={() => setDirection("encode")}>
            <FileCode2 size={16} aria-hidden="true" /> Encode
          </button>
          <button type="button" role="tab" aria-selected={direction === "decode"} className={direction === "decode" ? "is-active" : ""} onClick={() => setDirection("decode")}>
            <FileUp size={16} aria-hidden="true" /> Decode
          </button>
        </div>
      </div>

      {direction === "encode" ? (
        <Base64EncoderRunner key={`encode-${inputType}`} inputType={inputType} />
      ) : (
        <Base64DecoderRunner key={`decode-${inputType}`} inputType={inputType} />
      )}
    </div>
  );
}
