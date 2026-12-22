"use client";

import { useId, useState } from "react";

/** Folds its content on phones only; on wide screens the button is gone and everything shows (see .more in CSS). */
export function More({ label, less, name, children }: { label: string; less: string; name: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button type="button" className="more-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? less : label}
        <span className="sr-only">: {name}</span>
      </button>
      <div id={id} className="more" data-open={open}>
        {children}
      </div>
    </>
  );
}
