import { Check, Copy } from "lucide-react";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

/**
 * Button that copies `value` to the clipboard and flashes "Copied".
 */
export default function CopyButton({
  value,
  label = "Copy",
  className = "btn btn-secondary btn-sm press",
}) {
  const [copied, copy] = useCopyToClipboard();

  return (
    <button
      type="button"
      className={className}
      onClick={() => copy(value)}
      disabled={!value}
    >
      {copied ? (
        <Check size={14} aria-hidden="true" />
      ) : (
        <Copy size={14} aria-hidden="true" />
      )}
      {copied ? "Copied" : label}
    </button>
  );
}
