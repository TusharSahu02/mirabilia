import { useMemo, useState } from "react";
import { Eraser } from "lucide-react";
import OpenTextFileButton from "./OpenTextFileButton";
import { countText, formatDuration } from "../utils/wordCount";

export default function WordCounter() {
  const [input, setInput] = useState("");
  const [readingSpeed, setReadingSpeed] = useState(238);
  const [dragging, setDragging] = useState(false);

  const stats = useMemo(
    () => countText(input, { readingSpeed }),
    [input, readingSpeed],
  );

  const cells = [
    ["Words", stats.words.toLocaleString()],
    ["Characters", stats.chars.toLocaleString()],
    ["No spaces", stats.charsNoSpaces.toLocaleString()],
    ["Bytes (UTF-8)", stats.bytes.toLocaleString()],
    ["Sentences", stats.sentences.toLocaleString()],
    ["Paragraphs", stats.paragraphs.toLocaleString()],
    ["Lines", stats.lines.toLocaleString()],
    ["Unique words", stats.uniqueWords.toLocaleString()],
    [
      "Avg sentence",
      stats.avgSentenceLength ? `${stats.avgSentenceLength.toFixed(1)} words` : "—",
    ],
    ["Avg word", stats.avgWordLength ? stats.avgWordLength.toFixed(1) : "—"],
    ["Longest word", stats.longestWord || "—"],
    ["Reading time", formatDuration(stats.readingMinutes)],
    ["Speaking time", formatDuration(stats.speakingMinutes)],
  ];

  return (
    <div className="workbench-stage">
      <div
        className="wb-field"
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={async (event) => {
          event.preventDefault();
          setDragging(false);
          const file = event.dataTransfer.files?.[0];
          if (file) setInput(await file.text());
        }}
      >
        <label className="wb-label" htmlFor="word-counter-input">
          Text
          <span className="tabular">
            {stats.words.toLocaleString()} words
          </span>
        </label>
        <textarea
          id="word-counter-input"
          className="wb-textarea"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={
            dragging
              ? "Drop the file to load it…"
              : "Paste or type text to count words, characters, sentences and reading time…"
          }
          spellCheck="false"
        />
        <div className="wb-btn-group" style={{ alignItems: "center" }}>
          <OpenTextFileButton onLoad={setInput} />
          <button
            type="button"
            className="btn btn-secondary btn-sm press"
            onClick={() => setInput("")}
            disabled={!input}
          >
            <Eraser size={14} aria-hidden="true" /> Clear
          </button>
          <span className="section-sub" style={{ margin: 0 }}>
            Drop a text file anywhere on the box
          </span>
        </div>
      </div>

      <div className="wb-field" style={{ maxWidth: "260px" }}>
        <label className="wb-label" htmlFor="reading-speed">
          Reading speed (words/min)
        </label>
        <input
          id="reading-speed"
          className="wb-input"
          type="number"
          min="50"
          max="1000"
          step="10"
          value={readingSpeed}
          onChange={(event) => setReadingSpeed(Number(event.target.value))}
        />
      </div>

      <div className="wb-metrics-row" aria-label="Text statistics">
        {cells.map(([label, value]) => (
          <div className="wb-metric-cell" key={label}>
            <span className="wb-metric-val tabular" title={value}>
              {value}
            </span>
            <span className="wb-metric-key">{label}</span>
          </div>
        ))}
      </div>

      <div className="wb-field">
        <span className="wb-label">Frequent words</span>
        <div className="wb-btn-group">
          {stats.frequentWords.length ? (
            stats.frequentWords.map(({ word, count }) => (
              <span className="local-pill" key={word}>
                {word} <span className="tabular">{count}</span>
              </span>
            ))
          ) : (
            <span className="section-sub" style={{ margin: 0 }}>
              No words yet.
            </span>
          )}
        </div>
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
