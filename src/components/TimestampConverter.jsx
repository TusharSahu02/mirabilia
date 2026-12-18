import { useMemo, useState } from "react";
import { Clock, Eraser } from "lucide-react";
import CopyButton from "./CopyButton";
import { formatRelative, parseTimestamp } from "../utils/timestamp";

const UNITS = [
  { id: "auto", label: "Auto" },
  { id: "s", label: "Seconds" },
  { id: "ms", label: "Milliseconds" },
];

export default function TimestampConverter() {
  const [input, setInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [unit, setUnit] = useState("auto");

  const date = useMemo(() => parseTimestamp(input, unit), [input, unit]);

  const rows = date
    ? [
        ["ISO 8601 (UTC)", date.toISOString()],
        ["Local date & time", date.toLocaleString()],
        ["Unix seconds", String(Math.floor(date.getTime() / 1000))],
        ["Unix milliseconds", String(date.getTime())],
        ["Relative", formatRelative(date)],
      ]
    : [];

  return (
    <div className="workbench-stage">
      <div className="wb-btn-group" role="tablist" aria-label="Input unit">
        {UNITS.map((option) => (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={unit === option.id}
            className={`btn btn-sm press ${unit === option.id ? "btn-primary" : "btn-secondary"}`}
            onClick={() => setUnit(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="wb-field">
        <label className="wb-label" htmlFor="ts-input">
          Timestamp or date
        </label>
        <input
          id="ts-input"
          className="wb-input"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="1700000000 or 2024-01-02T03:04:05Z"
          spellCheck="false"
          autoCapitalize="off"
          autoCorrect="off"
        />
      </div>

      <div className="wb-btn-group">
        <button
          type="button"
          className="btn btn-primary press"
          onClick={() => setInput(String(Math.floor(Date.now() / 1000)))}
        >
          <Clock size={14} aria-hidden="true" /> Use current time
        </button>
        <button
          type="button"
          className="btn btn-secondary press"
          onClick={() => setInput("")}
          disabled={!input}
        >
          <Eraser size={14} aria-hidden="true" /> Clear
        </button>
      </div>

      {date ? (
        rows.map(([label, value]) => (
          <div className="wb-field" key={label}>
            <span className="wb-label">{label}</span>
            <div className="wb-btn-group" style={{ alignItems: "stretch" }}>
              <input
                className="wb-input"
                value={value}
                readOnly
                aria-label={label}
                spellCheck="false"
                style={{ flex: 1 }}
              />
              <CopyButton value={value} />
            </div>
          </div>
        ))
      ) : (
        input && (
          <div className="wb-status-bar wb-status-error" role="alert">
            Enter a valid timestamp or date.
          </div>
        )
      )}

      <div className="wb-status-bar">
        <span>
          {date
            ? "Converted locally · Nothing leaves this page"
            : "Ready · Enter a timestamp or date"}
        </span>
        <span>0 bytes sent to network</span>
      </div>
    </div>
  );
}
