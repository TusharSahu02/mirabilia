import { useMemo, useRef, useState } from "react";
import { FolderOpen } from "lucide-react";
import GeneratorOutput from "./GeneratorOutput";
import {
  EXTRACT_TYPES,
  SORT_OPTIONS,
  cleanText,
  extractText,
  textStats,
} from "../utils/textClean";

const CLEAN_GROUPS = [
  {
    legend: "Whitespace",
    options: [
      { id: "trimLines", label: "Trim each line" },
      { id: "collapseSpaces", label: "Remove extra spaces" },
    ],
  },
  {
    legend: "Lines",
    options: [
      { id: "removeEmptyLines", label: "Remove empty lines" },
      { id: "dedupeLines", label: "Remove duplicate lines" },
      { id: "dedupeIgnoreCase", label: "Remove duplicates (ignore case)" },
      { id: "removeLineNumbers", label: "Remove leading line numbers" },
    ],
  },
  {
    legend: "Content",
    options: [
      { id: "removeUrls", label: "Remove URLs" },
      { id: "removeEmails", label: "Remove email addresses" },
      { id: "stripHtml", label: "Strip HTML tags" },
      { id: "smartQuotes", label: "Smart quotes → straight quotes" },
    ],
  },
];

function Check({ label, checked, onChange }) {
  return (
    <label>
      <input type="checkbox" checked={checked} onChange={onChange} /> {label}
    </label>
  );
}

function OptionGroup({ legend, children }) {
  return (
    <fieldset className="wb-field" style={{ border: 0, padding: 0, margin: 0 }}>
      <legend className="wb-label">{legend}</legend>
      <div className="wb-btn-group">{children}</div>
    </fieldset>
  );
}

export default function TextCleaner() {
  const [tab, setTab] = useState("clean");
  const [input, setInput] = useState("");
  const [dragging, setDragging] = useState(false);
  const [unique, setUnique] = useState(false);
  const [extractTypes, setExtractTypes] = useState({
    urls: true,
    emails: true,
    hashtags: false,
    mentions: false,
    numbers: false,
    phones: false,
  });
  const [options, setOptions] = useState({
    trimLines: true,
    collapseSpaces: true,
    removeEmptyLines: true,
    dedupeLines: true,
    dedupeIgnoreCase: false,
    removeLineNumbers: false,
    sort: "",
    reverse: false,
    shuffle: false,
    removeUrls: false,
    removeEmails: false,
    stripHtml: false,
    smartQuotes: false,
  });
  const fileInputRef = useRef(null);

  const output = useMemo(
    () =>
      tab === "clean"
        ? cleanText(input, options)
        : extractText(
            input,
            Object.keys(extractTypes).filter((id) => extractTypes[id]),
            { unique },
          ),
    [tab, input, options, extractTypes, unique],
  );

  const stats = textStats(output);
  const matchCount = tab === "extract" && output ? output.split("\n").length : 0;

  const setOption = (id) =>
    setOptions((current) => ({ ...current, [id]: !current[id] }));

  const readFile = async (file) => {
    if (file) setInput(await file.text());
  };

  return (
    <div className="workbench-stage">
      <div className="wb-btn-group" role="tablist" aria-label="Text cleaner mode">
        {["clean", "extract"].map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={`btn btn-sm press ${tab === id ? "btn-primary" : "btn-secondary"}`}
            onClick={() => setTab(id)}
          >
            {id === "clean" ? "Clean" : "Extract"}
          </button>
        ))}
      </div>

      <div
        className="wb-field"
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          readFile(event.dataTransfer.files?.[0]);
        }}
      >
        <label className="wb-label" htmlFor="text-cleaner-input">
          Text
          <span className="tabular">
            {input.length.toLocaleString()} characters
          </span>
        </label>
        <textarea
          id="text-cleaner-input"
          className="wb-textarea"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={
            dragging
              ? "Drop the file to load it…"
              : "Paste text or drop a text, CSV or Markdown file…"
          }
          spellCheck="false"
        />
        <div className="wb-btn-group" style={{ alignItems: "center" }}>
          <input
            ref={fileInputRef}
            className="sr-only"
            type="file"
            accept=".txt,.csv,.md,text/plain,text/csv,text/markdown"
            onChange={(event) => {
              readFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
          <button
            type="button"
            className="btn btn-secondary btn-sm press"
            onClick={() => fileInputRef.current?.click()}
          >
            <FolderOpen size={14} aria-hidden="true" /> Open text file
          </button>
          <span className="section-sub" style={{ margin: 0 }}>
            Text, CSV or Markdown · processed locally
          </span>
        </div>
      </div>

      {tab === "clean" ? (
        <>
          {CLEAN_GROUPS.map((group) => (
            <OptionGroup key={group.legend} legend={group.legend}>
              {group.options.map((option) => (
                <Check
                  key={option.id}
                  label={option.label}
                  checked={options[option.id]}
                  onChange={() => setOption(option.id)}
                />
              ))}
            </OptionGroup>
          ))}

          <OptionGroup legend="Order">
            <label htmlFor="text-cleaner-sort">Sort</label>
            <select
              id="text-cleaner-sort"
              className="wb-select"
              value={options.sort}
              onChange={(event) =>
                setOptions((current) => ({
                  ...current,
                  sort: event.target.value,
                }))
              }
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <Check
              label="Reverse"
              checked={options.reverse}
              onChange={() => setOption("reverse")}
            />
            <Check
              label="Shuffle"
              checked={options.shuffle}
              onChange={() => setOption("shuffle")}
            />
          </OptionGroup>
        </>
      ) : (
        <OptionGroup legend="Extract">
          {EXTRACT_TYPES.map((type) => (
            <Check
              key={type.id}
              label={type.label}
              checked={extractTypes[type.id]}
              onChange={() =>
                setExtractTypes((current) => ({
                  ...current,
                  [type.id]: !current[type.id],
                }))
              }
            />
          ))}
          <Check
            label="Unique only"
            checked={unique}
            onChange={() => setUnique((current) => !current)}
          />
        </OptionGroup>
      )}

      <div className="wb-field">
        <label className="wb-label" htmlFor="text-cleaner-output">
          {tab === "clean" ? "Cleaned text" : "Extracted matches"}
          <span className="tabular">
            {tab === "clean"
              ? `${stats.chars} chars · ${stats.words} words · ${stats.lines} lines`
              : `${matchCount} matches`}
          </span>
        </label>
        <GeneratorOutput
          id="text-cleaner-output"
          value={output}
          filename={tab === "clean" ? "cleaned.txt" : "extracted.txt"}
          onClear={() => setInput("")}
        />
      </div>

      <div className="wb-status-bar">
        <span>
          {input
            ? "Processed locally · Nothing leaves this page"
            : "Ready · Paste text to get started"}
        </span>
        <span>0 bytes sent to network</span>
      </div>
    </div>
  );
}
