import { useState } from "react";

/**
 * Drag-and-drop text file handling for a drop target.
 * Returns the dragging flag and props to spread on the target element.
 */
export function useTextFileDrop(onText) {
  const [dragging, setDragging] = useState(false);

  return {
    dragging,
    dropProps: {
      onDragOver: (event) => {
        event.preventDefault();
        setDragging(true);
      },
      onDragLeave: () => setDragging(false),
      onDrop: async (event) => {
        event.preventDefault();
        setDragging(false);
        const file = event.dataTransfer.files?.[0];
        if (file) onText(await file.text());
      },
    },
  };
}
