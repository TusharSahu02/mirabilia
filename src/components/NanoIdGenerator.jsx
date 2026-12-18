import { useMemo, useState } from "react";
import { ShieldCheck, Shuffle } from "lucide-react";
import GeneratorOutput from "./GeneratorOutput";
import { DEFAULT_ALPHABET, nanoid } from "../utils/nanoid";

export default function NanoIdGenerator() {
  const [ids, setIds] = useState([]);
  const [size, setSize] = useState(21);
  const [quantity, setQuantity] = useState(1);
  const [alphabet, setAlphabet] = useState(DEFAULT_ALPHABET);

  const output = useMemo(() => ids.join("\n"), [ids]);

  const generate = () => {
    const length = Math.min(Math.max(Number(size) || 21, 1), 128);
    const count = Math.min(Math.max(Number(quantity) || 1, 1), 100);
    setIds(Array.from({ length: count }, () => nanoid(length, alphabet)));
  };

  return (
    <div className="workbench-stage">
      <div className="wb-status-bar">
        <span>
          <ShieldCheck size={17} aria-hidden="true" /> Generated locally in
          your browser. Nothing is sent over the network.
        </span>
      </div>

      <div className="wb-grid-2">
        <div className="wb-field">
          <label className="wb-label" htmlFor="nanoid-size">
            Length
          </label>
          <input
            id="nanoid-size"
            className="wb-input"
            type="number"
            min="1"
            max="128"
            value={size}
            onChange={(event) => setSize(event.target.value)}
          />
        </div>
        <div className="wb-field">
          <label className="wb-label" htmlFor="nanoid-quantity">
            How many IDs
          </label>
          <input
            id="nanoid-quantity"
            className="wb-input"
            type="number"
            min="1"
            max="100"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
        </div>
      </div>

      <div className="wb-field">
        <label className="wb-label" htmlFor="nanoid-alphabet">
          Alphabet
          <span className="tabular">{alphabet.length} characters</span>
        </label>
        <input
          id="nanoid-alphabet"
          className="wb-input"
          type="text"
          value={alphabet}
          onChange={(event) => setAlphabet(event.target.value)}
          spellCheck="false"
          placeholder={DEFAULT_ALPHABET}
        />
      </div>

      <div className="wb-btn-group">
        <button
          type="button"
          className="btn btn-primary press"
          onClick={generate}
        >
          <Shuffle size={14} aria-hidden="true" /> Generate
        </button>
      </div>

      <div className="wb-field">
        <label className="wb-label" htmlFor="nanoid-output">
          Generated IDs
          <span className="tabular">
            {ids.length} {ids.length === 1 ? "ID" : "IDs"}
          </span>
        </label>
        <GeneratorOutput
          id="nanoid-output"
          value={output}
          filename="nanoids.txt"
          onClear={() => setIds([])}
        />
      </div>
    </div>
  );
}
