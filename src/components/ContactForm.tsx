"use client";

import { useState } from "react";
import { dict, links, type Lang } from "@/lib/content";

const MAX = 5000;

/** No backend, no keys: the form composes an email in the visitor's own mail app. */
export function ContactForm({ lang }: { lang: Lang }) {
  const t = dict[lang].contact.form;
  const [count, setCount] = useState(0);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const v = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const body = `${v.message}\n\n— ${v.name}${v.company ? ` · ${v.company}` : ""}\n${v.email}`;
    const subject = `${t.subject}${v.company ? ` — ${v.company}` : ""}`;
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="contact-form" onSubmit={onSubmit} data-ink>
      <div className="field">
        <input id="f-company" name="company" autoComplete="organization" placeholder=" " maxLength={120} />
        <label htmlFor="f-company">{t.company}</label>
      </div>
      <div className="field">
        <input id="f-name" name="name" autoComplete="name" required placeholder=" " maxLength={120} />
        <label htmlFor="f-name">{t.name} *</label>
      </div>
      <div className="field">
        <input id="f-email" name="email" type="email" autoComplete="email" required placeholder=" " maxLength={200} />
        <label htmlFor="f-email">{t.email} *</label>
      </div>
      <div className="field field-area">
        <textarea
          id="f-message"
          name="message"
          required
          rows={5}
          maxLength={MAX}
          placeholder=" "
          aria-describedby="f-count f-hint"
          onChange={(e) => setCount(e.target.value.length)}
        />
        <label htmlFor="f-message">{t.message} *</label>
        <span id="f-count" className="count" aria-live="polite">
          {count.toLocaleString(lang === "pt" ? "pt-BR" : "en")} / {MAX.toLocaleString(lang === "pt" ? "pt-BR" : "en")} {t.chars}
        </span>
      </div>
      <p id="f-hint" className="hint">{t.hint}</p>
      <button type="submit" className="ink-btn">
        <span className="ink-btn-blot" aria-hidden="true" />
        <span className="ink-btn-text">{t.send}</span>
        <span className="ink-btn-arrow" aria-hidden="true">→</span>
      </button>
    </form>
  );
}
