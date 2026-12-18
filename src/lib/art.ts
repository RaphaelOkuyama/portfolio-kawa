// Deterministic generators for the sumi-e scene: same seed, same painting, on server and client.

export function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => n.toFixed(1);

/** A mountain ridge across a 1600×900 canvas: `line` is the crest, `fill` the closed wash below it. */
export function ridge(seed: number, base: number, amp: number, peaks = 3, w = 1600, h = 900) {
  const r = rng(seed);
  const p1 = r() * 6.28;
  const p2 = r() * 6.28;
  const centers = Array.from({ length: peaks }, () => ({ x: r() * w, s: 110 + r() * 260, a: 0.45 + r() * 0.55 }));
  const pts: [number, number][] = [];
  for (let x = -20; x <= w + 20; x += 14) {
    let y = 0;
    for (const c of centers) y += c.a * Math.exp(-((x - c.x) ** 2) / (2 * c.s * c.s));
    y += 0.07 * Math.sin(x / 90 + p1) + 0.04 * Math.sin(x / 31 + p2) + (r() - 0.5) * 0.035;
    pts.push([x, base - y * amp]);
  }
  const line = "M" + pts.map(([x, y]) => `${x},${f(y)}`).join(" L");
  return { line, fill: `${line} L${w + 20},${h} L-20,${h} Z` };
}

/** An irregular river stone outline. */
export function stone(seed: number, rx = 90, ry = 62) {
  const r = rng(seed);
  const n = 14;
  const pts = Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    const k = 0.86 + r() * 0.22;
    return [100 + Math.cos(t) * rx * k, 100 + Math.sin(t) * ry * k] as const;
  });
  // closed Catmull-Rom spline through the points
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + " Z";
}

