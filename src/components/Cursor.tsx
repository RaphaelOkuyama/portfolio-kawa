"use client";

import { useEffect, useRef } from "react";

/** A drop of ink that trails the pointer and swells over anything clickable. Fine pointers only. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dot.current;
    const root = document.documentElement;
    if (!el || !matchMedia("(pointer: fine)").matches || root.classList.contains("rm")) return;
    let x = -100, y = -100, cx = x, cy = y, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.dataset.hover = String(!!(e.target as HTMLElement).closest("a, button, input, textarea, label"));
    };
    const leave = () => (el.dataset.visible = "false");
    const enter = () => (el.dataset.visible = "true");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    el.dataset.visible = "true";
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <div ref={dot} className="cursor" aria-hidden="true" data-visible="false">
      <span />
    </div>
  );
}
