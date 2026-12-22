"use client";

import { useEffect, useRef } from "react";
import { createWater, type Disc, type Falls, type Reach } from "@/lib/water";

/**
 * The course, measured on the real page: a thread at the foot of the mountain, under the project pictures (the bridges),
 * over the waterfall, around the stones, wider at each section until it is the sea.
 */
function survey(main: HTMLElement) {
  const origin = main.getBoundingClientRect();
  const W = main.clientWidth, H = window.innerHeight;
  const box = (el: Element | string) => {
    const r = (typeof el === "string" ? main.querySelector(el)! : el).getBoundingClientRect();
    return { left: r.left, top: r.top - origin.top, right: r.right, bottom: r.bottom - origin.top, width: r.width, height: r.height };
  };
  const phone = W <= 860;
  const hero = box(".hero"), head = box("#projetos .section-head"), others = box(".others"), falls = box(".falls");
  const about = box("#sobre"), stack = box("#stack"), school = box("#formacao"), contact = box("#contato"), sea = box(".sea");
  const stackHead = box("#stack .section-head"), talk = box(".contact-body");
  const shots = [...main.querySelectorAll(".case-shot")].map(box);
  const stones: Disc[] = [...main.querySelectorAll(".stone")].map((el) => {
    const b = box(el);
    return { x: b.left + b.width / 2, y: b.top + b.height / 2, r: b.width * 0.4 };
  });

  /** Down a lane from one height to another, meandering about once per `bend` px. */
  const lane = (x: number, from: number, to: number, w0: number, w1: number, sway: number, bend = 420): Reach[] => {
    const n = Math.max(1, Math.round((to - from) / bend));
    return Array.from({ length: n + 1 }, (_, i) => ({
      x: x + (i % n ? sway * (i % 2 ? 1 : -1) : 0),
      y: from + ((to - from) * i) / n,
      w: w0 + ((w1 - w0) * i) / n,
    }));
  };
  const left = phone ? 2 : W * 0.15, right = phone ? W - 2 : W * 0.86;
  const u = phone ? W * 0.02 : W * 0.0095; // the river's unit of width
  const lip = falls.left + falls.width * 0.475;

  const course: Reach[] = [
    { x: W * 0.655, y: hero.bottom - H * 0.24, w: 0 },
    { x: W * 0.64, y: hero.bottom - H * 0.12, w: u * 0.35 },
    { x: W * 0.665, y: hero.bottom - H * 0.01, w: u * 0.55 },
    { x: W * (phone ? 0.8 : 0.71), y: hero.bottom + H * 0.1, w: u * 0.8 },
  ];
  if (phone) course.push({ x: W * 0.95, y: head.top + head.height * 0.55, w: u * 1.15 }, { x: right, y: shots[0].top - 40, w: u * 1.5 });
  else course.push({ x: W * 0.8, y: (hero.bottom + H * 0.1 + shots[0].top - 60) / 2, w: u * 1.3 });
  // Under each picture the river changes banks. It goes in between the name and the story, by the picture's top edge,
  // and comes out below on the far bank, where the details leave it a lane.
  shots.forEach((shot, i) => {
    const x = i % 2 ? right : left;
    const next = i < 2 ? shots[i + 1].top - (phone ? 40 : 220) : others.bottom - 40;
    const w = u * (1.7 + i * 0.75);
    const from = i % 2 ? -1 : 1; // the bank it comes from
    const gate = (from > 0 ? shot.right : shot.left) - from * shot.width * 0.03;
    if (phone) course.push({ x: W * 0.5, y: shot.top + shot.height * 0.5, w });
    else course.push({ x: gate + from * W * 0.05, y: shot.top - 60, w }, { x: gate - from * W * 0.1, y: shot.top + shot.height * 0.3, w });
    course.push(...lane(x, shot.bottom + 40, next, w, w + u * 0.7, phone ? 5 : W * 0.03, phone ? 260 : W * 0.24));
  });
  const base = falls.top + falls.height * 0.84;
  course.push(
    { x: lip, y: falls.top + falls.height * 0.06, w: falls.width * 0.062 },
    { x: lip, y: falls.top + falls.height * 0.17, w: falls.width * 0.052, fall: 1 },
    { x: lip + falls.width * 0.03, y: base - falls.height * 0.1, w: falls.width * 0.066, fall: 1 },
    // straight down to the foot, and only there it opens into a pool, wide enough for its water to lie level
    { x: lip + falls.width * 0.045, y: base - falls.height * 0.012, w: falls.width * 0.074, fall: 1 },
    { x: lip + falls.width * 0.05, y: base + falls.height * 0.04, w: falls.width * (phone ? 0.14 : 0.25) },
  );
  const first = stones[0], last = stones[stones.length - 1];
  const bed = phone ? stones[0].r * 1.75 : W * 0.118;
  if (phone) course.push(...lane(W, base + falls.height * 0.32, stackHead.bottom - 20, u * 3.4, u * 4, 4));
  // the pool needs room to narrow back into a stream, or on a wide screen the river folds over it
  else course.push(...lane(W * 0.165, Math.max(about.top - 40, base + falls.height * 0.04 + W * 0.24), about.bottom - 40, W * 0.066, W * 0.084, W * 0.03, W * 0.34), { x: W * 0.23, y: stackHead.top + stackHead.height * 0.85, w: W * 0.095 });
  const mid = phone ? first.x : W * 0.5;
  course.push(
    { x: mid, y: first.y - (phone ? 60 : 30), w: bed * 0.94 },
    { x: mid, y: (first.y + last.y) / 2, w: bed },
    { x: mid + W * 0.01, y: last.y + 60, w: bed },
  );
  if (phone) course.push({ x: W * 0.8, y: school.top + 120, w: u * 8 }, ...lane(W, school.top + 330, contact.top - 40, u * 6, u * 7, 6));
  else course.push({ x: W * 0.72, y: school.top + 90, w: W * 0.108 }, ...lane(W * 0.86, school.top + 420, contact.top - 60, W * 0.11, W * 0.13, W * 0.01, 560));
  // The mouth: the bed runs straight down while its banks open, so the ribbon never folds.
  const open = sea.top, floor = sea.bottom, mx = W * (phone ? 1 : 0.85);
  course.push(
    { x: mx, y: contact.top + (talk.top - contact.top) * 0.5, w: W * (phone ? 0.16 : 0.13) },
    { x: mx, y: Math.min(talk.bottom, open - 60), w: W * (phone ? 0.2 : 0.16) },
    { x: mx, y: open + H * 0.08, w: W * (phone ? 0.5 : 0.4) },
    { x: mx, y: open + H * 0.3, w: W * 0.8 },
    { x: mx, y: open + H * 0.52, w: W * 1.5 },
    { x: mx, y: floor + 60, w: W * 1.7 },
  );
  const sun: Disc = { x: W * (phone ? 0.64 : 0.7), y: open + (floor - open) * 0.5, r: Math.min(150, Math.max(56, W * 0.082)) };
  const cliff: Falls = { x: lip + falls.width * 0.045, lip: falls.top + falls.height * 0.1, foot: base, w: falls.width * 0.1 };
  return { course, stones, sun, cliff, sea: [open, floor] as [number, number], soft: phone ? 0.72 : 1 };
}

export function River() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const main = canvas.parentElement!;
    const root = document.documentElement;
    const water = createWater(canvas);
    if (!water) return; // the paintings and the painted-paper sea in CSS stay
    root.classList.add("water");
    const calm = root.classList.contains("rm");
    const lite = root.classList.contains("lite");

    let density = lite ? 0.8 : Math.min(window.devicePixelRatio, 1.5);
    let [w, h, tall] = [0, 0, 0];
    let [front, goal, flow, rush, plunge] = [calm ? 1e6 : 0, 0, 0, 0, 0];
    let [raf, then, lastY] = [0, 0, window.scrollY];
    let [frames, spent, mouth] = [0, 0, Infinity];

    const lay = () => {
      const s = survey(main);
      water.lay(s.course);
      mouth = s.sea[0];
      water.scenery(s.sea, s.sun, s.stones, s.cliff, s.soft);
    };
    const paint = (now: number, dt: number) => {
      // The canvas travels with the page and is re-anchored every frame, so the water never slides against the text.
      const top = -main.getBoundingClientRect().top - (h - window.innerHeight) / 2;
      canvas.style.transform = `translate3d(0, ${top}px, 0)`;
      water.draw({ width: w, height: h, top, time: now, dt, flow, plunge, surge: Math.min(rush / 1800, 1), front });
    };
    const tick = (ms: number) => {
      const now = ms / 1000;
      const gap = now - then;
      const dt = Math.min(gap, 0.05);
      then = now;
      const y = window.scrollY;
      rush += (Math.min(Math.abs(y - lastY) / Math.max(gap, 0.001), 2600) - rush) * Math.min(1, dt * 5);
      lastY = y;
      flow += dt * (44 + rush * 0.11);
      plunge += dt * (1 + rush * 0.0003);
      // The river runs after the reader and catches up when they stop. However fast they go, its head stays on screen.
      // The open water is already there when it comes into view.
      goal = Math.max(goal, water.reached(y + window.innerHeight * (y + window.innerHeight * 0.9 > mouth ? 1.4 : y < 40 ? 1 : 0.8)));
      front = Math.max(front, goal - window.innerHeight * 0.65);
      front += (goal - front) * (1 - Math.exp(-Math.min(gap, 0.5) * 2.4)); // real time, so it keeps up on a slow machine
      paint(now, dt);
      // a slow graphics chip gets fewer pixels instead of fewer frames
      [frames, spent] = [frames + 1, spent + Math.min(gap, 0.2)];
      if (frames === 40 || spent > 1.2) {
        if (spent / frames > 0.022 && density > 0.5) {
          density *= 0.75;
          water.resize(w, h, density);
        }
        [frames, spent] = [0, 0];
      }
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      const [nw, nh] = [canvas.clientWidth, canvas.clientHeight];
      if (nw !== w || nh !== h) water.resize(nw, nh, density);
      else if (Math.abs(main.offsetHeight - tall) < 4) return; // a lazy image settling by a pixel
      [w, h, tall] = [nw, nh, main.offsetHeight];
      lay();
      if (calm) paint(0, 0);
    });
    ro.observe(main);
    ro.observe(canvas);

    if (calm) {
      const still = () => paint(0, 0);
      window.addEventListener("scroll", still, { passive: true });
      return () => {
        window.removeEventListener("scroll", still);
        ro.disconnect();
      };
    }

    // Asleep while only the footer is on screen.
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      then = performance.now() / 1000;
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(main);

    // A pointer draws a wake as it crosses the water, a finger leaves a ring where it lands.
    const touch = (e: PointerEvent) => {
      const y = e.clientY - main.getBoundingClientRect().top;
      if (e.type === "pointerdown") water.touch(e.clientX, y);
      else if (e.pointerType !== "touch") water.follow(e.clientX, y);
    };
    window.addEventListener("pointermove", touch, { passive: true });
    window.addEventListener("pointerdown", touch, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", touch);
      window.removeEventListener("pointerdown", touch);
    };
  }, []);

  return <canvas ref={ref} className="river" aria-hidden="true" />;
}
