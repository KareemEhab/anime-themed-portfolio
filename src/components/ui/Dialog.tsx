"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { play } from "@/lib/sound";

interface Props {
  open: boolean;
  onClose: () => void;
  label: string;
  className?: string;
  children: ReactNode;
}

/** Native modal dialog: focus trap, Escape and focus return come from the browser. */
export function Dialog({ open, onClose, label, className = "", children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      play("open");
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-label={label}
      onClose={() => {
        play("close");
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="dialog-body">
        <button type="button" className="dialog-close" onClick={() => ref.current?.close()}>Close</button>
        {children}
      </div>
    </dialog>
  );
}
