"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { dict, sectionIds, stationKanji, type Lang, type SectionId } from "@/lib/content";
import { getLenis } from "@/lib/scroll";
import { Hanko } from "./Art";

export function Navigation({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const other: Lang = lang === "pt" ? "en" : "pt";
  const locale = lang === "pt" ? "pt-BR" : "en";
  const [active, setActive] = useState<SectionId>("inicio");
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const altitude = useRef<HTMLSpanElement>(null);

  // Current section + journey progress.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id as SectionId)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const root = document.documentElement;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        root.style.setProperty("--progress", String(p));
        // the descent: from the 2,400 m summit in the hero to sea level at the footer
        if (altitude.current) altitude.current.textContent = (Math.round((2400 * (1 - p)) / 10) * 10).toLocaleString(locale);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [locale]);

  // Mobile menu: lock scroll, focus first link, close on Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("menu-open");
    getLenis()?.stop();
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuBtn.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.classList.remove("menu-open");
      getLenis()?.start();
    };
  }, [open]);

  return (
    <>
      <header className="topbar">
        <a href="#inicio" className="brand" aria-label={`Raphael Okuyama — ${t.nav.inicio}`}>
          <Hanko size={34} />
          <span className="brand-name">Raphael Okuyama</span>
        </a>
        <p className="current" aria-live="polite">
          <span className="current-kanji" aria-hidden="true">{stationKanji[active]}</span>
          <span>{t.nav[active]}</span>
        </p>
        <div className="topbar-end">
          <Link href={`/${other}`} hrefLang={other} className="lang" aria-label={t.langSwitch.label}>
            <span aria-hidden="true" className={lang === "pt" ? "on" : ""}>PT</span>
            <span aria-hidden="true">/</span>
            <span aria-hidden="true" className={lang === "en" ? "on" : ""}>EN</span>
          </Link>
          <a href="#contato" className="topbar-cta">{t.hero.cta}</a>
          <button
            ref={menuBtn}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="menu-kanji" aria-hidden="true">目次</span>
            <span className="sr-only">Menu</span>
            <span className="menu-lines" aria-hidden="true" />
          </button>
        </div>
        <div className="progress-hair" aria-hidden="true" />
      </header>

      <nav className="rail" aria-label={t.navLabel}>
        <div className="rail-line" aria-hidden="true" title={t.progressLabel} />
        <ol>
          {sectionIds.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? "on" : ""} aria-current={active === id ? "location" : undefined}>
                <span className="rail-label">{t.nav[id]}</span>
                <span className="rail-kanji" aria-hidden="true">{stationKanji[id]}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <p className="altimeter" aria-hidden="true">
        <span lang="ja">標高</span>
        <span className="altimeter-num">
          <span ref={altitude}>{(2400).toLocaleString(locale)}</span> m
        </span>
      </p>

      <div id="menu" className="menu" data-open={open} data-lenis-prevent hidden={!open}>
        <nav aria-label={t.navLabel}>
          <ol>
            {sectionIds.map((id, i) => (
              <li key={id} style={{ "--i": i } as React.CSSProperties}>
                <a ref={i === 0 ? firstLink : undefined} href={`#${id}`} onClick={() => setOpen(false)}>
                  <span className="menu-item-kanji" aria-hidden="true">{stationKanji[id]}</span>
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <Link href={`/${other}`} hrefLang={other} className="menu-lang">{t.langSwitch.label}</Link>
      </div>
    </>
  );
}
