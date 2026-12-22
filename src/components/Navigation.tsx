"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { dict, links, sectionIds, stationKanji, type Lang, type SectionId } from "@/lib/content";
import { Hanko } from "./Art";

/** What a recruiter looks for; the other sections stay in the footer and in the phone menu. */
const barIds = ["projetos", "experiencia", "sobre", "contato"] as const;

export function Navigation({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const other: Lang = lang === "pt" ? "en" : "pt";
  const [active, setActive] = useState<SectionId>("inicio");
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const hair = useRef<HTMLDivElement>(null);
  // Switching language keeps the visitor in the section they were reading.
  const otherHref = active === "inicio" ? `/${other}` : `/${other}#${active}`;

  // Current section + reading progress.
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
    const sea = document.querySelector(".sea");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        // written on the bar itself: a variable on <html> would restyle the whole page every frame
        if (hair.current) hair.current.style.transform = `scaleX(${p})`;
        root.classList.toggle("scrolled", window.scrollY > 40);
        // over the dark water the bar turns dark too
        const depth = sea?.getBoundingClientRect();
        root.classList.toggle("deep", !!depth && depth.top + depth.height * 0.3 < 34);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Mobile menu: lock scroll, keep focus inside, close on Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    root.classList.add("menu-open");
    behind.forEach((el) => (el.inert = true));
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
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  return (
    <>
      <header className="topbar">
        <a href="#inicio" className="brand">
          <Hanko size={34} />
          <span className="brand-name">Raphael Okuyama</span>
        </a>
        <p className="current" aria-hidden="true">
          <span className="current-kanji">{stationKanji[active]}</span>
          <span>{t.nav[active]}</span>
        </p>
        <nav className="bar-nav" aria-label={t.navLabel}>
          <ul>
            {barIds.map((id) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Link href={otherHref} hrefLang={other} className="lang" aria-label={t.langSwitch}>
          <span aria-hidden="true" className={lang === "pt" ? "on" : ""}>PT</span>
          <span aria-hidden="true">/</span>
          <span aria-hidden="true" className={lang === "en" ? "on" : ""}>EN</span>
        </Link>
        <button
          ref={menuBtn}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{open ? t.close : t.menu}</span>
          <span className="menu-lines" aria-hidden="true" />
        </button>
        <div ref={hair} className="progress-hair" aria-hidden="true" />
      </header>

      <div id="menu" className="menu" data-open={open} inert={!open}>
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
        <p className="menu-extra">
          <a href={links.cv[lang]} download>{t.contact.cv}</a>
          <Link href={otherHref} hrefLang={other} onClick={() => setOpen(false)}>{t.langSwitch}</Link>
        </p>
      </div>
    </>
  );
}
