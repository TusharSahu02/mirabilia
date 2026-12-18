import { useRef } from "react";
import { FolderOpen } from "lucide-react";

/**
 * Hidden file input plus a button that loads a text file's contents.
 */
export default function OpenTextFileButton({
  onLoad,
  accept = ".txt,.csv,.md,text/plain,text/csv,text/markdown",
}) {
  const inputRef = useRef(null);

  return (
    <>
      <input
        ref={inputRef}
        className="sr-only"
        type="file"
        accept={accept}
        onChange={async (event) => {
          const file = event.target.files?.[0];
          if (file) onLoad(await file.text());
          event.target.value = "";
        }}
      />
      <button
        type="button"
        className="btn btn-secondary btn-sm press"
        onClick={() => inputRef.current?.click()}
      >
        <FolderOpen size={14} aria-hidden="true" /> Open text file
      </button>
    </>
  );
}
