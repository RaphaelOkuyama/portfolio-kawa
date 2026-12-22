"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Scroll and pointer choreography for everything but the water (River). Renders nothing. */
export function Scene() {
  useEffect(() => {
    const root = document.documentElement;
    const calm = root.classList.contains("rm");
    const lite = root.classList.contains("lite");
    const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);

    // Titles and brushstrokes come in once, when they enter the view.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    all("[data-reveal]").forEach((el) => (calm ? el.classList.add("is-in") : io.observe(el)));

    // Nothing in the hero keeps moving once it is off screen.
    const hero = document.querySelector<HTMLElement>(".hero");
    const heroIo = new IntersectionObserver(([e]) => hero?.classList.toggle("asleep", !e.isIntersecting));
    if (hero) heroIo.observe(hero);

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (calm) return;

      // Leaving the summit: near things go first, the range and the sun stay behind.
      const leave = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
      all("[data-far]").forEach((el) => gsap.to(el, { y: () => window.innerHeight * Number(el.dataset.far), ease: "none", scrollTrigger: { ...leave, invalidateOnRefresh: true } }));
      gsap.to(".hero-first", { y: "-0.5em", ease: "none", scrollTrigger: leave });
      gsap.to(".hero-last", { y: "-0.18em", ease: "none", scrollTrigger: leave });

      all("[data-depth]").forEach((el) => {
        const shift = Number(el.dataset.depth) * (lite ? 48 : 120);
        gsap.fromTo(el, { y: shift }, { y: -shift, ease: "none", scrollTrigger: { trigger: el.closest("section"), start: "top bottom", end: "bottom top", scrub: true } });
      });

      // Each project is laid like a bridge from the bank its name stands on, whole at every moment,
      // and it is in place when its last row of pixels enters the window.
      all(".case-frame").forEach((frame) => {
        const from = frame.closest(".case-flip") ? "100% 0%" : "0% 0%";
        gsap.fromTo(frame, { scale: 0.8, transformOrigin: from }, { scale: 1, ease: "none", scrollTrigger: { trigger: frame.parentElement, start: "top bottom", end: "bottom bottom", scrub: 0.5 } });
      });

      // Section paintings are painted by the scroll itself: the ink blot grows as you descend.
      all(".section-art .painted").forEach((el) =>
        gsap.fromTo(el, { "--reveal": "0%" }, { "--reveal": "620%", ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 92%", end: "top 20%", scrub: 0.6 } }),
      );

      // One turn of the brush: the circle closes as it reaches the middle of the window. GSAP rounds pixels by default,
      // which would turn this 0-to-1 offset into a jump.
      gsap.fromTo(".enso-stroke", { strokeDashoffset: 1.04 }, { strokeDashoffset: 0, autoRound: false, ease: "none", stagger: 0.04, scrollTrigger: { trigger: ".enso", start: "top 80%", end: "center 55%", scrub: 0.5 } });

      // The story soaks into the paper word by word, at reading pace.
      all(".soak").forEach((el) =>
        gsap.fromTo(el.querySelectorAll(".word"), { opacity: 0.35 }, { opacity: 1, ease: "none", stagger: 0.35, scrollTrigger: { trigger: el, start: "top 84%", end: "bottom 52%", scrub: 0.4 } }),
      );
    });
    // Lazy images and fonts can change the height after the triggers were measured.
    let height = document.body.offsetHeight;
    const ro = new ResizeObserver(() => {
      if (Math.abs(document.body.offsetHeight - height) < 4) return;
      height = document.body.offsetHeight;
      ScrollTrigger.refresh();
    });
    ro.observe(document.body);

    // The hero landscape leans toward the pointer (CSS reads --mx/--my per layer depth).
    let raf = 0;
    const aim = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const mountains = hero?.querySelector<HTMLElement>(".mountains");
    const follow = () => {
      cur.x += (aim.x - cur.x) * 0.06;
      cur.y += (aim.y - cur.y) * 0.06;
      mountains?.style.setProperty("--mx", cur.x.toFixed(4));
      mountains?.style.setProperty("--my", cur.y.toFixed(4));
      raf = Math.abs(aim.x - cur.x) + Math.abs(aim.y - cur.y) > 0.001 ? requestAnimationFrame(follow) : 0;
    };
    const onPointer = (e: PointerEvent) => {
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(follow);
    };
    const tilt = !calm && !lite && matchMedia("(pointer: fine)").matches && hero;
    if (tilt) hero.addEventListener("pointermove", onPointer);

    return () => {
      io.disconnect();
      heroIo.disconnect();
      ro.disconnect();
      if (tilt) hero.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, []);

  return null;
}
