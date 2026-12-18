"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToId, setLenis } from "@/lib/scroll";

/** Wires smooth scroll, parallax layers, ink reveals and in-page anchors. Renders nothing. */
export function Scene() {
  useEffect(() => {
    const root = document.documentElement;
    const calm = root.classList.contains("rm");
    const lite = root.classList.contains("lite");

    // Ink reveals: elements bloom once when they enter the view.
    const targets = document.querySelectorAll<HTMLElement>("[data-ink],[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          el.addEventListener("animationend", () => el.classList.add("is-done"), { once: true });
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    // With the intro playing, hold the hero reveals until the ink opens (timings match .intro in CSS).
    const intro = root.classList.contains("intro-on");
    const startReveals = () => targets.forEach((el) => (calm ? el.classList.add("is-in", "is-done") : io.observe(el)));
    const timers: number[] = [];
    if (intro) {
      timers.push(window.setTimeout(startReveals, 2000));
      timers.push(window.setTimeout(() => root.classList.remove("intro-on"), 3100));
    } else startReveals();

    // In-page anchors go through one path so focus moves with the scroll.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!document.getElementById(id)) return;
      e.preventDefault();
      scrollToId(id);
    };
    document.addEventListener("click", onClick);

    if (calm) {
      return () => {
        io.disconnect();
        document.removeEventListener("click", onClick);
        timers.forEach(clearTimeout);
      };
    }

    gsap.registerPlugin(ScrollTrigger);
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!lite) {
      lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
        const depth = Number(el.dataset.depth) * (lite ? 0.4 : 1);
        gsap.fromTo(
          el,
          { y: depth * 120 },
          {
            y: -depth * 120,
            ease: "none",
            scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Section paintings are painted by the scroll itself: the ink blot grows as you descend.
      document.querySelectorAll<HTMLElement>(".section-art .painted, .sea .painted").forEach((el) => {
        gsap.fromTo(
          el,
          { "--reveal": "0%", scale: 1.06, filter: lite ? "none" : "blur(8px)" },
          {
            "--reveal": "620%",
            scale: 1,
            filter: lite ? "none" : "blur(0px)",
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top 92%", end: "top 25%", scrub: 0.8 },
          },
        );
      });

    });

    // The hero landscape leans toward the pointer (CSS reads --mx/--my per layer depth).
    const hero = document.querySelector<HTMLElement>(".hero");
    let raf = 0;
    const aim = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const follow = () => {
      cur.x += (aim.x - cur.x) * 0.06;
      cur.y += (aim.y - cur.y) * 0.06;
      hero?.style.setProperty("--mx", cur.x.toFixed(4));
      hero?.style.setProperty("--my", cur.y.toFixed(4));
      raf = Math.abs(aim.x - cur.x) + Math.abs(aim.y - cur.y) > 0.001 ? requestAnimationFrame(follow) : 0;
    };
    const onPointer = (e: PointerEvent) => {
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(follow);
    };
    const tilt = !lite && matchMedia("(pointer: fine)").matches && hero;
    if (tilt) hero.addEventListener("pointermove", onPointer);

    return () => {
      io.disconnect();
      document.removeEventListener("click", onClick);
      timers.forEach(clearTimeout);
      if (tilt) hero.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(raf);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
