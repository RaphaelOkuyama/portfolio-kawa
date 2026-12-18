import { ridge, rng, stone } from "@/lib/art";

/**
 * Painted layers (Nano Banana, converted to ink-on-alpha WebP by scripts/ink-alpha.py).
 * Remove an entry to fall back to the code-drawn SVG layer.
 */
const paintedLayers: Partial<Record<"far" | "mid" | "near", string>> = {
  far: "/art/far.webp",
  mid: "/art/mid.webp",
  near: "/art/near.webp",
};

/** Shared SVG filters: rough brush edges and ink bleed. */
export function InkDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
        </filter>
        <filter id="rough-strong" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="16" />
        </filter>
        <filter id="bleed" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="d" />
          <feGaussianBlur in="d" stdDeviation="0.7" />
        </filter>
        <linearGradient id="wash-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#15120e" stopOpacity="0.92" />
          <stop offset="0.45" stopColor="#15120e" stopOpacity="0.35" />
          <stop offset="1" stopColor="#15120e" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="wash-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a342c" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#3a342c" stopOpacity="0.14" />
          <stop offset="1" stopColor="#3a342c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="wash-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6d665b" stopOpacity="0.32" />
          <stop offset="0.6" stopColor="#6d665b" stopOpacity="0.05" />
          <stop offset="1" stopColor="#6d665b" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="mist">
          <stop offset="0" stopColor="#eee7d8" stopOpacity="1" />
          <stop offset="1" stopColor="#eee7d8" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/**
 * Opening, pure CSS so it covers the page before hydration: a drop of ink falls, floods the
 * paper, the 奥山 seal is stamped on it, then the ink tears open onto the site.
 * Shown only when the boot script set html.intro (once per session, never with reduced motion).
 */
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <span className="intro-drop" />
      <span className="intro-ink" />
      <div className="intro-seal">
        <Hanko size={88} />
        <p>Raphael Okuyama</p>
      </div>
    </div>
  );
}

/** Vermilion seal with 奥山 — the single accent colour, used sparingly. */
export function Hanko({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg className={`hanko ${className}`} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="36" height="36" rx="3" className="hanko-ground" filter="url(#rough)" />
      <text x="20" y="18" textAnchor="middle" className="hanko-text">奥</text>
      <text x="20" y="34" textAnchor="middle" className="hanko-text">山</text>
    </svg>
  );
}

function Layer({ kind, depth, children }: { kind: keyof typeof paintedLayers; depth: number; children: React.ReactNode }) {
  const src = paintedLayers[kind];
  return (
    <div className={`layer layer-${kind}`} data-depth={depth}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="painted" />
      ) : (
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
          {children}
        </svg>
      )}
    </div>
  );
}

/** The deep mountain (奥山) where the river is born: layered ridges, mist and the sun. */
export function Mountains() {
  const far = ridge(3, 540, 260, 4);
  const far2 = ridge(17, 600, 200, 3);
  const mid = ridge(8, 740, 210, 3);
  const near = ridge(21, 905, 150, 2);

  return (
    <div className="mountains" aria-hidden="true" data-reveal>
      <div className="layer layer-sun" data-depth={0.9}>
        <svg viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="62" className="sun" filter="url(#bleed)" />
        </svg>
      </div>
      <Layer kind="far" depth={0.7}>
        <path d={far.fill} fill="url(#wash-far)" filter="url(#rough-strong)" className="wash" />
        <path d={far2.fill} fill="url(#wash-far)" filter="url(#rough-strong)" className="wash" />
        <path d={far.line} className="crest crest-far draw" pathLength={1} filter="url(#rough)" />
      </Layer>
      <div className="layer layer-mist" data-depth={0.5}>
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
          <ellipse cx="420" cy="600" rx="520" ry="70" fill="url(#mist)" />
          <ellipse cx="1250" cy="640" rx="600" ry="80" fill="url(#mist)" />
        </svg>
      </div>
      <Layer kind="mid" depth={0.4}>
        <path d={mid.fill} fill="url(#wash-mid)" filter="url(#rough-strong)" className="wash" />
        <path d={mid.line} className="crest crest-mid draw" pathLength={1} filter="url(#rough)" />
      </Layer>
      <Layer kind="near" depth={0.15}>
        <path d={near.fill} fill="url(#wash-dark)" filter="url(#rough-strong)" className="wash" />
        <path d={near.line} className="crest crest-near draw" pathLength={1} filter="url(#rough)" />
      </Layer>
    </div>
  );
}

/**
 * Painting behind a section, revealed by the ink-blot mask: one landscape per altitude
 * as the page walks down from the summit (hero) to the sea (footer).
 */
export function SectionArt({ src, variant }: { src: string; variant: "about" | "stack" | "projects" | "experience" | "education" | "contact" }) {
  return (
    <div className={`section-art section-art-${variant}`} aria-hidden="true" data-reveal data-depth={0.25}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="painted" width={2000} height={1125} loading="lazy" decoding="async" />
    </div>
  );
}

/** Riverbed stone holding a kanji. */
export function Stone({ seed, kanji }: { seed: number; kanji: string }) {
  const r = rng(seed);
  return (
    <svg className="stone" viewBox="0 0 200 200" aria-hidden="true" focusable="false" style={{ rotate: `${(r() - 0.5) * 18}deg` }}>
      <path d={stone(seed, 82 + r() * 10, 58 + r() * 12)} className="stone-body" filter="url(#rough)" />
      <text x="100" y="100" dominantBaseline="central" textAnchor="middle" className="stone-kanji">
        {kanji}
      </text>
    </svg>
  );
}

/** Open ensō circle painted in one stroke. */
export function Enso({ className = "" }: { className?: string }) {
  return (
    <svg className={`enso ${className}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false" data-reveal>
      <path
        d="M118 30 C 60 22, 22 70, 30 118 C 38 168, 100 186, 140 162 C 178 140, 184 82, 152 52 C 140 40, 128 36, 122 36"
        className="enso-stroke draw"
        pathLength={1}
        filter="url(#bleed)"
      />
    </svg>
  );
}

/** Heartbeat painted as a brush line — for the telecardiology project. */
export function Heartbeat() {
  const beat = (x: number) =>
    `L${x},60 L${x + 22},60 Q${x + 30},50 ${x + 38},60 L${x + 50},60 L${x + 56},68 L${x + 64},10 L${x + 72},92 L${x + 80},60 L${x + 96},60 Q${x + 110},42 ${x + 124},60`;
  const d = `M0,60 ${beat(60)} L300,60 ${beat(320)} L560,60 ${beat(580)} L840,60`;
  return (
    <svg className="heartbeat" viewBox="0 0 840 100" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-reveal>
      <path d={d} className="heartbeat-stroke draw" pathLength={1} filter="url(#rough)" />
    </svg>
  );
}

/** The sea where the river ends: a full-bleed painted band above the footer. */
export function Sea() {
  return (
    <div className="sea" aria-hidden="true" data-reveal>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/sea.webp" alt="" className="painted" width={2000} height={857} loading="lazy" decoding="async" />
    </div>
  );
}

/** Hand-painted underline that draws itself under a heading. */
export function BrushLine({ className = "" }: { className?: string }) {
  return (
    <svg className={`brushline ${className}`} viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M4 15 C 80 6, 170 20, 250 11 S 360 9, 396 13" className="draw" pathLength={1} filter="url(#rough)" />
    </svg>
  );
}

/** One red-crowned crane (丹頂, tanchō) in flight, facing right; the wings flap in CSS. */
function Crane() {
  return (
    <svg viewBox="0 0 160 80" aria-hidden="true" focusable="false" filter="url(#rough)">
      <path className="crane-wing crane-wing-far" d="M74 39 C66 24 56 10 36 3 C42 13 50 25 60 40 Z" />
      <path d="M56 41 L16 46 M57 43 L20 50" className="crane-line" />
      <path d="M57 38 Q46 36 41 42 Q48 45 57 45 Z" />
      <ellipse cx="70" cy="42" rx="16" ry="5.5" />
      <path d="M84 40 Q100 35 122 36" className="crane-neck" />
      <ellipse cx="125" cy="36" rx="4.2" ry="3" />
      <circle cx="125" cy="33.4" r="1.7" className="crane-crown" />
      <path d="M128 36.4 L141 38" className="crane-line" />
      <path className="crane-wing" d="M80 38 C74 20 62 4 40 -4 C48 8 56 24 66 40 Z" />
    </svg>
  );
}

/** Three cranes crossing the summit sky — in Japan, a sign of luck and long life. */
export function Cranes() {
  return (
    <div className="cranes" aria-hidden="true">
      <div className="flock">
        <span className="crane crane-1"><Crane /></span>
        <span className="crane crane-2"><Crane /></span>
        <span className="crane crane-3"><Crane /></span>
      </div>
    </div>
  );
}

