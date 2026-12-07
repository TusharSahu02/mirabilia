import { X } from "lucide-react";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";

export default function UndoToast() {
  const { toast, setToast } = useWorkspace();

  if (!toast) return null;

  return (
    <div className="undo-toast" role="status" aria-live="polite">
      <span className="undo-toast-msg">{toast.message}</span>
      {toast.onUndo && (
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => {
            toast.onUndo();
            setToast(null);
          }}
        >
          {toast.undoLabel || "Undo"}
        </button>
      )}
      <button
        type="button"
        className="undo-toast-close"
        aria-label="Dismiss notification"
        onClick={() => setToast(null)}
      >
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  );
}
