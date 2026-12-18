import { useMemo, useState } from "react";
import { ShieldCheck, Shuffle } from "lucide-react";
import GeneratorOutput from "./GeneratorOutput";
import { uuidv4, uuidv7 } from "../utils/uuid";

function formatUuid(uuid, { uppercase, hyphenless, braces }) {
  let value = hyphenless ? uuid.replace(/-/g, "") : uuid;
  if (uppercase) value = value.toUpperCase();
  return braces ? `{${value}}` : value;
}

export default function UuidGenerator() {
  const [ids, setIds] = useState([]);
  const [version, setVersion] = useState("v4");
  const [quantity, setQuantity] = useState(1);
  const [uppercase, setUppercase] = useState(false);
  const [hyphenless, setHyphenless] = useState(false);
  const [braces, setBraces] = useState(false);

  const output = useMemo(
    () =>
      ids
        .map((id) => formatUuid(id, { uppercase, hyphenless, braces }))
        .join("\n"),
    [ids, uppercase, hyphenless, braces],
  );

  const generate = () => {
    const count = Math.min(Math.max(Number(quantity) || 1, 1), 100);
    setIds(
      Array.from({ length: count }, () =>
        version === "v7" ? uuidv7() : uuidv4(),
      ),
    );
  };

  return (
    <div className="workbench-stage">
      <div className="wb-status-bar">
        <span>
          <ShieldCheck size={17} aria-hidden="true" /> Generated locally in
          your browser. Nothing is sent over the network.
        </span>
      </div>

      <div className="wb-btn-group" role="tablist" aria-label="UUID version">
        {["v4", "v7"].map((v) => (
          <button
            key={v}
            type="button"
            role="tab"
            aria-selected={version === v}
            className={`btn btn-sm press ${version === v ? "btn-primary" : "btn-secondary"}`}
            onClick={() => setVersion(v)}
          >
            {v.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="wb-btn-group" style={{ alignItems: "flex-end" }}>
        <div className="wb-field" style={{ maxWidth: "140px" }}>
          <label className="wb-label" htmlFor="uuid-quantity">
            How many
          </label>
          <input
            id="uuid-quantity"
            className="wb-input"
            type="number"
            min="1"
            max="100"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
        </div>
        <button
          type="button"
          className="btn btn-primary press"
          onClick={generate}
        >
          <Shuffle size={14} aria-hidden="true" /> Generate
        </button>
      </div>

      <div className="wb-btn-group">
        <label>
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(event) => setUppercase(event.target.checked)}
          />{" "}
          Uppercase
        </label>
        <label>
          <input
            type="checkbox"
            checked={hyphenless}
            onChange={(event) => setHyphenless(event.target.checked)}
          />{" "}
          No hyphens
        </label>
        <label>
          <input
            type="checkbox"
            checked={braces}
            onChange={(event) => setBraces(event.target.checked)}
          />{" "}
          Braces
        </label>
      </div>

      <div className="wb-field">
        <label className="wb-label" htmlFor="uuid-output">
          Generated UUIDs
          <span className="tabular">
            {ids.length} {ids.length === 1 ? "ID" : "IDs"}
          </span>
        </label>
        <GeneratorOutput
          id="uuid-output"
          value={output}
          filename="uuids.txt"
          onClear={() => setIds([])}
        />
      </div>
    </div>
  );
}
