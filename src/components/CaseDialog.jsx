import { useLayoutEffect, useId, useRef } from "react";
import { X } from "lucide-react";

export function CaseDialog({ title, onClose, children }) {
  const ref = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const modal = ref.current;
    modal.showModal();
    return () => modal.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="case-dialog paper"
      aria-labelledby={titleId}
      onCancel={onClose}
      onClick={event => {
        if (event.target === ref.current) onClose();
      }}
    >
      <div className="dialog-content">
        <button type="button" className="close" aria-label="Close" onClick={onClose}>
          <X />
        </button>
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </dialog>
  );
}
