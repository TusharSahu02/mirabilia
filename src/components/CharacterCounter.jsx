import { useMemo, useState } from "react";
import GeneratorOutput from "./GeneratorOutput";
import OpenTextFileButton from "./OpenTextFileButton";
import { useTextFileDrop } from "../hooks/useTextFileDrop";
import { countText } from "../utils/wordCount";

export default function CharacterCounter() {
  const [input, setInput] = useState("");
  const { dragging, dropProps } = useTextFileDrop(setInput);
  const stats = useMemo(() => countText(input), [input]);

  const summary = input
    ? [
        `Characters: ${stats.chars}`,
        `Characters (no spaces): ${stats.charsNoSpaces}`,
        `Bytes (UTF-8): ${stats.bytes}`,
        `Words: ${stats.words}`,
        `Lines: ${stats.lines}`,
      ].join("\n")
    : "";

  const cells = [
    ["Characters", stats.chars.toLocaleString()],
    ["No spaces", stats.charsNoSpaces.toLocaleString()],
    ["Bytes (UTF-8)", stats.bytes.toLocaleString()],
    ["Words", stats.words.toLocaleString()],
    ["Lines", stats.lines.toLocaleString()],
  ];

  return (
    <div className="workbench-stage">
      <div className="wb-field" {...dropProps}>
        <label className="wb-label" htmlFor="character-counter-input">
          Text
          <span className="tabular">{stats.chars.toLocaleString()} chars</span>
        </label>
        <textarea
          id="character-counter-input"
          className="wb-textarea"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={
            dragging
              ? "Drop the file to load it…"
              : "Paste or type text to count characters, spaces and bytes…"
          }
          spellCheck="false"
        />
        <div className="wb-btn-group" style={{ alignItems: "center" }}>
          <OpenTextFileButton onLoad={setInput} />
          <span className="section-sub" style={{ margin: 0 }}>
            Text file · processed locally
          </span>
        </div>
      </div>

      <div className="wb-metrics-row" aria-label="Character statistics">
        {cells.map(([label, value]) => (
          <div className="wb-metric-cell" key={label}>
            <span className="wb-metric-val tabular">{value}</span>
            <span className="wb-metric-key">{label}</span>
          </div>
        ))}
      </div>

      <div className="wb-field">
        <label className="wb-label" htmlFor="character-counter-output">
          Result
        </label>
        <GeneratorOutput
          id="character-counter-output"
          value={summary}
          filename="character-count.txt"
          onClear={() => setInput("")}
        />
      </div>

      <div className="wb-status-bar">
        <span>
          {input
            ? "Counted locally · Nothing leaves this page"
            : "Ready · Paste text to get started"}
        </span>
        <span>0 bytes sent to network</span>
      </div>
    </div>
  );
}
