import type Lenis from "lenis";

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => (lenis = l);
export const getLenis = () => lenis;

/** Smooth-scroll to a section and move keyboard focus there. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { force: true, duration: 1.8 });
  else el.scrollIntoView({ behavior: document.documentElement.classList.contains("rm") ? "auto" : "smooth" });
  el.focus({ preventScroll: true });
  history.replaceState(null, "", `#${id}`);
}
