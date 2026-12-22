"use client";

import { useState } from "react";

export function CopyEmail({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`; // clipboard blocked: open the mail app instead
    }
  };
  return (
    <button type="button" className="ink-btn ink-btn-small copy-btn" onClick={copy} data-copied={copied}>
      <span className="ink-btn-blot" aria-hidden="true" />
      <span className="copy-idle" aria-hidden={copied}>{label}</span>
      <span className="copy-done" role="status">{copied ? done : ""}</span>
    </button>
  );
}
