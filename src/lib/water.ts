// The river: a ribbon mesh laid along a course measured on the page, painted by one fragment shader over a small
// simulated surface that carries the ripples. No WebGL library.

/** A point of the course in page pixels. `w` is half the width of the water; `fall` is 1 where it drops. */
export type Reach = { x: number; y: number; w: number; fall?: number };
export type Disc = { x: number; y: number; r: number };
/** The waterfall: its middle, the height of its lip, where it lands and half its width there. */
export type Falls = { x: number; lip: number; foot: number; w: number };

const STONES = 6;
const CELL = 4; // page pixels per cell of the simulated surface
const DRIFT = 0.3; // how much of the current carries the ripples
const SPRAY = 70;

const vertex = `#version 300 es
layout(location=0) in vec2 pos;
layout(location=1) in vec4 bed; // offset from the centre, half width, distance from the source, fall
uniform highp vec3 view; // width, height, scroll
out vec2 p;
out vec4 b;
void main() {
  p = pos; b = bed;
  gl_Position = vec4(pos.x / view.x * 2. - 1., 1. - (pos.y - view.z) / view.y * 2., 0., 1.);
}`;

const screen = `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.); }`;

// The surface: a wave equation on a coarse grid. Whatever touches the water pushes it down here, and the rings spread,
// cross and bounce off the stones by themselves. Seen at a slant, they travel slower up and down than sideways.
const surface = `#version 300 es
precision highp float;
uniform sampler2D before;        // height, and height one step earlier
uniform ivec2 grid;
uniform int shift;               // rows the window has moved since the last step
uniform vec2 origin;
uniform float time, press;
uniform vec4 stroke;             // the pointer's path during this step
uniform vec3 tap;                // x, y, force
uniform vec4 falls;
uniform vec3 stones[${STONES}];
out vec2 next;
float at(ivec2 q) { return any(lessThan(q, ivec2(0))) || any(greaterThanEqual(q, grid)) ? 0. : texelFetch(before, q, 0).r; }
float chance(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy) + ivec2(0, shift);
  bool known = q.y >= 0 && q.y < grid.y;
  vec2 c = known ? texelFetch(before, q, 0).rg : vec2(0);
  float h = c.r + (c.r - c.g) * .984
    + .105 * (at(q + ivec2(1, 0)) + at(q - ivec2(1, 0)) - 2. * c.r)
    + .038 * (at(q + ivec2(0, 1)) + at(q - ivec2(0, 1)) - 2. * c.r);
  vec2 p = origin + gl_FragCoord.xy * ${CELL}.;
  // Pushed down in the middle and up around it, so it breaks into rings. The ends of each stretch are eased so that
  // the next one picks up exactly where it fades: a path of any speed leaves one clean wake.
  if (press > 0.) {
    vec2 a = p - stroke.xy, b = stroke.zw - stroke.xy;
    float len = length(b), along = dot(a, b / len);
    vec2 d = (a - b / len * along) * vec2(1., 1.75);
    float near = dot(d, d) / 170.;
    h -= press * (1. - near) * exp(-near) * (smoothstep(-18., 18., along) - smoothstep(-18., 18., along - len));
  }
  if (tap.z > 0.) {
    vec2 d = (p - tap.xy) * vec2(1., 1.75);
    float near = dot(d, d) / 200.;
    h -= tap.z * (1. - near) * exp(-near);
  }
  // the current laps at the stones
  for (int i = 0; i < ${STONES}; i++) {
    float R = stones[i].z;
    if (R < 1.) continue;
    vec2 d = (p - stones[i].xy) / R;
    float r = length(d * vec2(1., 1.25));
    if (r < .92) h = 0.;
    else if (r < 1.14) h += sin(time * 9. + float(i) * 2.1) * pow(.5 + .5 * sin(time * .9 + float(i) * 1.7 + atan(d.y, d.x) * 2.), 2.) * .009;
  }
  // the fall pounds the pool
  for (int i = 0; i < 3; i++) {
    float n = floor(time * 14. + float(i) * .33);
    vec2 d = (p - falls.xz - (vec2(chance(vec2(n, i)), chance(vec2(i, n))) - .5) * vec2(falls.w * 1.7, 22.)) * vec2(1., 1.75);
    float near = dot(d, d) / 240.;
    h -= .045 * (1. - near) * exp(-near);
  }
  // rings leave through the edge of the window instead of bouncing back
  vec2 rim = min(gl_FragCoord.xy, vec2(grid) - gl_FragCoord.xy);
  next = vec2(h * smoothstep(0., 10., min(rim.x, rim.y) + 4.) * .998, c.r);
}`;

// Drops thrown up where the fall lands, each on its own arc.
const spray = `#version 300 es
uniform highp vec3 view;
uniform vec4 falls;
uniform float time, scale;
out float bright;
out vec3 tone;                   // light over the rock, ink over the paper
float chance(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  float i = float(gl_VertexID), life = .55 + .6 * chance(vec2(i, 1.)), beat = time / life + chance(vec2(i, 2.));
  float n = floor(beat), t = fract(beat) * life;
  float side = chance(vec2(i, n)) * 2. - 1.;
  vec2 q = falls.xz + vec2(side * falls.w * .62, 4.) + vec2(side * 70. + (chance(vec2(n, i)) - .5) * 90., -60. - 210. * chance(vec2(i + 9., n))) * t + vec2(0., 260. * t * t);
  gl_Position = vec4(q.x / view.x * 2. - 1., 1. - (q.y - view.z) / view.y * 2., 0., 1.);
  gl_PointSize = scale * (1.4 + 2.6 * chance(vec2(i, 3.))) * (1. - .5 * fract(beat));
  bright = smoothstep(0., .08, t) * (1. - fract(beat));
  tone = chance(vec2(i, 5.)) < .5 ? vec3(.992, .975, .935) : vec3(.2, .22, .23);
}`;
const dot = `#version 300 es
precision mediump float;
in float bright;
in vec3 tone;
out vec4 color;
void main() { color = vec4(tone, 1.) * bright * smoothstep(.5, .3, length(gl_PointCoord - .5)); }`;

// The water is seen at a slant, as in a hanging scroll. Narrow, it is a stream: long hairs of current that follow the
// bed. As it widens it calms down into short level strokes, with banks made of the ends of those strokes, and from
// there to the open sea only depth and distance change.
const fragment = `#version 300 es
precision highp float;
in vec2 p;
in vec4 b;
uniform vec3 view;
uniform float time, flow, plunge, surge, front, soft, total;
uniform vec2 sea;               // top and bottom of the open water
uniform vec3 sun;
uniform vec3 stones[${STONES}];
uniform vec4 falls;             // middle, lip, foot, half width
uniform sampler2D waves;
uniform vec4 lake;              // corner of the simulated surface, and one over its size
out vec4 color;

const vec3 DEEP = vec3(.059, .078, .094);  // same value as --deep in globals.css
const vec3 LIGHT = vec3(.992, .975, .935);
const vec3 SHU = vec3(.722, .196, .102);

float hash(vec2 q) {
  uvec2 u = uvec2(ivec2(q)) * uvec2(1597334673u, 3812015801u);
  return float((u.x ^ u.y) * 1597334673u) / 4294967295.;
}
float noise(vec2 q) {
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 q) { return noise(q) * .56 + noise(q * 2.03 + 7.1) * .28 + noise(q * 4.1 + 3.7) * .16; }
float wave(vec2 q) { return texture(waves, (q - lake.xy) * lake.zw).r; }
/** A brush line \`th\` px thick at distance \`d\` px. */
float line(float d, float th) { return 1. - smoothstep(th * .5, th * .5 + 1.2, abs(d)); }

void main() {
  float s = b.x, w = b.y, v = b.z, fall = b.w;
  float side = s < 0. ? 1. : 2.;
  float hw = min(w, 170.);
  float wide = smoothstep(3., 34., w);

  // the open water comes toward the reader: strokes grow with depth
  float under = max(p.y - sea.x, 0.);
  float depth = clamp(under / (sea.y - sea.x), 0., 1.);
  float Y = min(p.y, sea.x) + 560. * log(1. + under / 560.);

  // the ripples: one flank of each ring catches the light, the other holds the ink
  vec2 slope = vec2(wave(p + vec2(4., 0.)) - wave(p - vec2(4., 0.)), wave(p + vec2(0., 4.)) - wave(p - vec2(0., 4.)));
  float facing = slope.y + slope.x * .45;
  slope = clamp(slope, -.22, .22); // the strokes bend with it, but never fold
  float lit = smoothstep(.02, .22, facing), shade = smoothstep(.02, .22, -facing);

  // each stone wears a broken line of foam and drags a mirror below it
  float ring = 0., glow = 0., mirror = 0.;
  for (int i = 0; i < ${STONES}; i++) {
    float R = stones[i].z;
    if (R < 1.) continue;
    vec2 d = (p - stones[i].xy) / R;
    if (abs(d.x) > 3.4 || d.y < -2. || d.y > 5.) continue;
    float a = noise(vec2(d.x * 2.2 + float(i) * 7., time * .5)) * .22;
    float r = length(vec2(d.x, (d.y - .22) * 1.55));
    float gaps = smoothstep(.36, .6, noise(vec2(atan(d.y, d.x) * 2.2 + float(i) * 5., time * .22)));
    ring += line((r - 1.2 - a * .5) * R, 1.8) * gaps * .9;
    ring += line((r - 1.55 - a - .06 * sin(time * 1.1 + float(i))) * R, 1.3) * smoothstep(.45, .7, noise(vec2(d.x * 1.7 - 4., d.y * 2. + time * .2))) * .6;
    float vee = abs(d.x) - .95 - max(d.y, 0.) * .3 - a;
    ring += line(vee * R, 1.5) * smoothstep(.1, .8, d.y) * exp(-max(d.y, 0.) * .75) * gaps;
    glow += smoothstep(.3, 1., d.y) * exp(-d.x * d.x * 2.2) * exp(-max(d.y - 1., 0.) * .8);
    mirror += smoothstep(1.02, .7, abs(d.x) + max(d.y - .9, 0.) * .3) * smoothstep(0., .4, d.y) * smoothstep(2.3, .5, d.y);
  }
  // Level strokes, in three sizes. The two smaller ones are pairs of layers that drift against each other: where they
  // meet a stroke lights up, where they part it goes out, so the water glitters in place instead of sliding by.
  float calmSea = smoothstep(0., .2, depth);
  float swell = sin(Y / 19. + 3.2 * noise(vec2(p.x / 380. + 3., Y / 70. - time * .16)) - time * 1.5) * calmSea; // rolls toward the reader
  vec2 m = vec2(p.x + 30. * (noise(vec2(Y / 80., time * .11)) - .5) + slope.x * 26., Y + slope.y * 16. + swell * 2.6);
  float broad = fbm(vec2(m.x / 330. + 11., (m.y - flow * .34) / 30.));
  float mid = (noise(vec2(m.x / 120. + time * .16, (m.y - flow * .46) / 6.5)) + noise(vec2(m.x / 96. - time * .2 + 40., (m.y - flow * .2) / 6.1)) - 1.) * .72 + .5;
  float fine = (noise(vec2(m.x / 46. - time * .3, (m.y - flow * .55) / 2.7)) + noise(vec2(m.x / 38. + time * .36 + 9., (m.y - flow * .26) / 2.9)) - 1.) * .72 + .5;
  float stroke = broad * .5 + mid * .32 + fine * .18 + swell * .075; // 0 to 1, around .5

  // banks: a slow wander plus the uneven ends of the strokes
  float ends = noise(vec2(p.x / (34. + hw * .5) + side * 13., (Y - flow * .06) / 5.)) * .65 + noise(vec2(p.x / 21., Y / 2.3)) * .35 - .5;
  float wander = noise(vec2(v / 330., side * 3.1)) - .5;
  float e = w + w * .46 * wander * (1. - fall) + ends * (4. + hw * .52) * (1. - fall * .7) - abs(s);
  // the stream turns into level water over a long stretch and in patches: first its glints lie down, then the ink,
  // then the banks
  float turn = smoothstep(max(view.x * .064, 28.), max(view.x * .114, 54.), w);
  turn += ((broad - .5) * 1.5 + (noise(vec2(p.x / 150. + 3., Y / 46.)) - .5) * .7) * turn * (1. - turn) * 2.2;
  float lie = smoothstep(.04, .6, turn);
  float calm = smoothstep(.2, .82, turn);
  float bank = smoothstep(.4, 1., turn);
  float inside = smoothstep(-1.5, 2. + hw * .05, e);

  float run = clamp(v / total, 0., 1.);
  float t = mix(.62, .2 + .2 * run, wide);
  float shore = exp(-max(e, 0.) / (3. + hw * .16)) * .3;
  float ink = t + (stroke - .5) * mix(.2, 1.15, wide) + shore * (.4 + broad);
  float shine = smoothstep(.56, .8, stroke + (fine - .5) * .3) * .75 + smoothstep(.72, .9, mid) * .4;
  ink = clamp(ink, 0., .85) * (.9 + .2 * noise(p * .6));

  // the stream: a wet wash, dense under one bank and then the other, combed by the current
  // (lengths along the bed are fixed: divided by a width that changes, the far end of a long river would shimmer)
  if (bank < .999) {
    float q = s + (noise(vec2((v - flow * .9) / 120., 4.)) - .5) * w * .8 + slope.x * min(w * .5, 16.);
    float at = v + slope.y * 16.;
    // Quick in the middle, held back by the banks: the current is painted twice, each copy sheared by that difference
    // and faded out before it tears, while the other takes over.
    float drag = -min(s * s / (w * w), 1.) * 190.;
    float turnover = fract(flow * 2.2 / 260.);
    float late = fract(turnover + .5);
    float share = 1. - abs(2. * turnover - 1.);
    float even = 1. / sqrt(share * share + (1. - share) * (1. - share));
    float v1 = at - drag * (turnover - .5), v2 = at - drag * (late - .5) + 700.;
    float fineness = 1. / (w * .045 + .8);
    float hair = .5 + even * mix(noise(vec2(q / (w * .12 + 1.3), (v2 - flow * 1.9) / 170.)) - .5, noise(vec2(q / (w * .12 + 1.3), (v1 - flow * 1.9) / 170.)) - .5, share);
    float comb = .5 + even * mix(noise(vec2(q * fineness + 9., (v2 - flow * 2.6) / 95.)) - .5, noise(vec2(q * fineness + 9., (v1 - flow * 2.6) / 95.)) - .5, share);
    float foam = .5 + even * mix(noise(vec2(q / (w * .08 + 1.1) + 31., (v2 - flow * 2.2) / 60.)) - .5, noise(vec2(q / (w * .08 + 1.1) + 31., (v1 - flow * 2.2) / 60.)) - .5, share);
    // its hairs break into short pieces before they turn
    if (lie > 0.) hair = mix(hair, noise(vec2(q / (w * .2 + 1.3), (v - flow * 1.4) / 26.)), lie * .7);
    if (lie > 0.) comb = mix(comb, noise(vec2(q / (w * .13 + .8) + 9., (v - flow * 1.6) / 13.)), lie * .8);
    float pool = fbm(vec2(s / (w * 1.5) + 4., (v - flow * .3) / 160.));
    float lean = clamp((noise(vec2(v / 330., 2.7)) - .5) * 3.4, -.8, .8);
    float dense = exp(-pow((s / w - lean) * 1.35, 2.));
    float brook = .1 + dense * (.2 + pool * .5) + (hair - .5) * .34 + (comb - .5) * .3;
    float edge = w * (1. + surge * .22) * (.94 + .5 * (noise(vec2(v / 190., side * 5.3)) - .5)) + (hair * .5 + comb * .5 - .5) * w * .85 - abs(s);
    ink = mix(clamp(brook, .03, .8) * (.9 + .2 * noise(p * .6)), ink, calm);
    float crest = foam * .72 + comb * .28 + surge * .06;
    shine = mix(smoothstep(.62, .8, crest) * (.35 + dense * .65) + smoothstep(.74, .92, comb) * .3, shine, lie);
    inside = mix(smoothstep(-1., 1.5 + w * .14, edge), inside, bank);
    e = mix(edge, e, bank);
  }

  // The fall: seconds since the lip instead of pixels, so the water gathers speed and its threads stretch as they drop.
  // Heavier sheets come down through them, their middle first.
  float churn = 0.;
  if (fall > .001) {
    float age = (sqrt(14400. + 2200. * max(p.y - falls.y, 0.)) - 120.) / 1100. - plunge;
    float lane = s / w;
    float veil = fbm(vec2(lane * 7., age * 3.4));
    float thread = fbm(vec2(lane * 17. + 20., age * 2.3));
    float sheet = noise(vec2(lane * 1.5 + 40., (age + lane * lane * .12) * 4.6));
    ink = mix(ink, smoothstep(.5, .78, veil) * .42 + smoothstep(.58, .74, thread) * .4 * (1.2 - sheet), fall);
    shine = mix(shine, smoothstep(.54, .3, veil) * .75 + smoothstep(.52, .82, sheet) * .55, fall);
  }
  // it lands in foam that never settles, under a breath of mist
  vec2 pool = (p - falls.xz) / vec2(falls.w * 1.25, 46.);
  float mist = 0.;
  if (abs(pool.x) < 2.2 && abs(pool.y - .1) < 4.) {
    float boil = noise(vec2(p.x / 24. + time * .8, p.y / 11. - time * 2.6)) * .62 + noise(vec2(p.x / 11. - time * 1.3, p.y / 6. - time * 3.8)) * .38;
    churn = exp(-pool.x * pool.x * 1.6 - pool.y * pool.y * (pool.y < 0. ? 3.4 : 1.1));
    shine += smoothstep(.85, .45, boil + (1. - churn) * .5) * churn * .9;
    ink *= 1. - churn * .6;
    float puff = fbm(vec2(p.x / 74. - time * .1, (p.y + time * 20.) / 52.));
    mist = smoothstep(.3, .72, puff) * exp(-pool.x * pool.x * .75 - (pool.y + .7) * (pool.y + .7) * (pool.y < -.7 ? .3 : 1.)) * .62;
  }

  // down to the floor
  float open = smoothstep(.02, .8, depth + (broad - .5) * .5 * (1. - depth) + (mid - .5) * .12 * (1. - depth));
  float floorInk = max(open, smoothstep(.8, .97, depth));
  ink = mix(ink, 1., floorInk);
  shine = mix(shine, smoothstep(.5, .78, stroke + (fine - .5) * .35) * .42 * (1. - smoothstep(.55, .95, depth)), smoothstep(.12, .5, open));

  float broken = smoothstep(.34, .56, mid * .6 + fine * .4); // a dry brush: nothing on the water is one clean line
  ink = mix(ink, 1., clamp(mirror, 0., 1.) * .62 * broken);
  shine += clamp(ring, 0., 1.) * mix(.5, .4, open) + glow * smoothstep(.55, .75, fine) * .5;
  ink = mix(ink, 1., clamp(ring, 0., 1.) * .42 * (1. - open));
  float seen = (1. - fall) * mix(.5, .3 + .7 * broken, max(calm, step(.001, depth)));
  shine += lit * mix(.62, .5, open) * seen;
  ink = mix(ink, 1., shade * .5 * (1. - open) * seen);

  // the paper drinks the river stroke by stroke
  float head = min(w, 130.);
  float nib = front - v - pow(min(abs(s) / (w + 1.), 1.4), 2.) * (8. + head * .5) + (noise(vec2(p.x / 90. + 5., Y / 5.5)) * .7 + noise(vec2(p.x / 30., Y / 2.2)) * .3 - .5) * (50. + head * 1.7);
  float tip = front - v - pow(min(abs(s) / (w + 1.), 1.5), 2.) * w * 1.6 + (noise(vec2(s / (w * .12 + 1.2) + 3., v / 70.)) - .5) * (40. + w * 1.8);
  float wet = mix(smoothstep(0., 40., tip), smoothstep(0., 24., nib), calm * (1. - fall));

  float halo = (1. - inside) * exp(min(e, 0.) / (10. + hw * .32)) * .13 * (.3 + broad) * wide * (1. - fall);
  float a = max(ink * inside, halo) * wet;
  float l = clamp(shine, 0., 1.) * inside * wet * wide;

  float keep = mix(soft, 1., smoothstep(0., .12, depth));
  a *= keep; l *= keep;
  vec3 rgb = DEEP * a;
  float alpha = a;

  // the sun of the first screen, broken by the swell
  if (depth > 0.) {
    float low = clamp((p.y - sun.y) / sun.z, -1.2, 7.);
    float k = min(1., sun.z / 112.); // a smaller sun takes a smaller swell, or it loses its shape
    float sway = ((noise(vec2(3., Y / (9. * k) - time * .9)) - .5) * 30. + (noise(vec2(p.x / (260. * k), Y / (30. * k) - time * .45)) - .5) * 54.) * k;
    float dx = p.x - sun.x + sway * (.3 + .3 * max(low, 0.));
    float disc = 1. - smoothstep(sun.z - 1.5, sun.z + 1.5, length(vec2(dx, p.y - sun.y)));
    disc *= mix(1., smoothstep(.36, .5, mid * .7 + fine * .3 + .36 - .24 * (low + .3)), smoothstep(-.5, .3, low));
    float trail = exp(-pow(dx / (sun.z * (.8 + .14 * max(low, 0.))), 2.) * 2.2) * smoothstep(.45, 1.05, low) * exp(-max(low - 1., 0.) * .5);
    float s1 = clamp(disc + trail * smoothstep(.52, .66, mid * .55 + fine * .45), 0., 1.) * inside * wet * smoothstep(.0, .1, depth);
    l *= 1. - s1 * .8;
    rgb = mix(rgb, SHU, s1 * .94);
    alpha = mix(alpha, 1., s1 * .94);
  }
  rgb = mix(rgb, mix(LIGHT, vec3(.78, .8, .78), open), l);
  alpha = mix(alpha, 1., l);
  mist *= wet * soft;
  rgb = mix(rgb, vec3(.93, .905, .85), mist);
  alpha = mix(alpha, 1., mist);
  color = vec4(rgb, alpha);
}`;

export function createWater(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const build = (vs: string, fs: string) => {
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      gl.attachShader(program, sh);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      if (!gl.isContextLost()) console.error("river shader:", gl.getAttachedShaders(program)?.map((sh) => gl.getShaderInfoLog(sh)).join(""), gl.getProgramInfoLog(program));
      return null;
    }
    const known = new Map<string, WebGLUniformLocation | null>();
    return {
      program,
      at(name: string) {
        if (!known.has(name)) known.set(name, gl.getUniformLocation(program, name));
        return known.get(name)!;
      },
    };
  };
  const river = build(vertex, fragment), pond = build(screen, surface), drops = build(spray, dot);
  if (!river || !pond || !drops) return null;

  // Two copies of the surface, read one and write the other. Without float targets it stays flat and the river still runs.
  const ripples = !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
  const target = gl.createFramebuffer();
  let sheets = [gl.createTexture()!, gl.createTexture()!];
  let [cols, rows, base, owed] = [1, 1, 0, 0];
  const flatten = () => {
    for (const sheet of sheets) {
      gl.bindTexture(gl.TEXTURE_2D, sheet);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, cols, rows, 0, gl.RG, gl.HALF_FLOAT, null);
      for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
      for (const zoom of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, zoom, gl.LINEAR);
    }
  };
  flatten();

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.enableVertexAttribArray(0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 24, 0);
  gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 8);
  // where the ribbon folds over itself on a tight bend the denser ink wins, instead of adding up
  gl.enable(gl.BLEND);

  let count = 0;
  let spine: { y: number; v: number }[] = [];
  let [stones, falls]: [number[], Falls] = [[], { x: 0, lip: 0, foot: -1e5, w: 1 }];
  // the pointer, the hand that glides after it through the water, and the last touch
  let [aim, hand, tap]: ([number, number] | null)[] = [null, null, null];

  /** Moves the simulated surface on by `dt` seconds, in steps of a sixtieth. The grid travels with the current. */
  const ripple = (top: number, time: number, dt: number, flow: number) => {
    const row = Math.floor((top - flow * DRIFT) / CELL);
    let shift = row - base;
    base = row;
    owed = Math.min(owed + dt * 60, 3);
    if (owed < 1 && !shift) return;
    gl.useProgram(pond.program);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.viewport(0, 0, cols, rows);
    gl.disable(gl.BLEND);
    gl.uniform2i(pond.at("grid"), cols, rows);
    gl.uniform2f(pond.at("origin"), 0, base * CELL + flow * DRIFT);
    gl.uniform4f(pond.at("falls"), falls.x, falls.lip, falls.foot, falls.w);
    gl.uniform3fv(pond.at("stones"), stones);
    do {
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sheets[1], 0);
      gl.bindTexture(gl.TEXTURE_2D, sheets[0]);
      gl.uniform1i(pond.at("shift"), shift);
      gl.uniform1f(pond.at("time"), time - owed / 60);
      const [from, to] = [hand, hand && aim && ([hand[0] + (aim[0] - hand[0]) * 0.2, hand[1] + (aim[1] - hand[1]) * 0.2] as [number, number])];
      const pace = from && to ? Math.hypot(to[0] - from[0], to[1] - from[1]) : 0;
      gl.uniform1f(pond.at("press"), pace > 0.4 ? Math.min(pace * 0.012, 0.11) : 0);
      if (from && to) gl.uniform4f(pond.at("stroke"), ...from, ...to);
      gl.uniform3f(pond.at("tap"), ...(tap ?? [0, 0]), tap ? 1.1 : 0);
      [hand, tap] = [to, null];
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      sheets = [sheets[1], sheets[0]];
      shift = 0;
      owed -= 1;
    } while (owed >= 1);
    owed = Math.max(owed, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.enable(gl.BLEND);
  };

  return {
    /** Lays the riverbed. */
    lay(course: Reach[]) {
      const mesh: number[] = [];
      spine = [];
      let v = 0;
      for (let i = 0; i < course.length - 1; i++) {
        const [a, b, c, d] = [course[Math.max(i - 1, 0)], course[i], course[i + 1], course[Math.min(i + 2, course.length - 1)]];
        const length = Math.hypot(c.x - b.x, c.y - b.y);
        const n = Math.max(4, Math.round(length / 4));
        for (let j = i ? 1 : 0; j <= n; j++) {
          const t = j / n;
          const ease = t * t * (3 - 2 * t);
          // cubic Hermite with tangents scaled to this stretch, so uneven points never make it loop
          const tan = (from: Reach, to: Reach, q: "x" | "y") => ((to[q] - from[q]) / (Math.hypot(to.x - from.x, to.y - from.y) || 1)) * length;
          const pos = (q: "x" | "y") =>
            (2 * t ** 3 - 3 * t ** 2 + 1) * b[q] + (t ** 3 - 2 * t ** 2 + t) * tan(a, c, q) + (3 * t ** 2 - 2 * t ** 3) * c[q] + (t ** 3 - t ** 2) * tan(b, d, q);
          const dir = (q: "x" | "y") =>
            (6 * t ** 2 - 6 * t) * b[q] + (3 * t ** 2 - 4 * t + 1) * tan(a, c, q) + (6 * t - 6 * t ** 2) * c[q] + (3 * t ** 2 - 2 * t) * tan(b, d, q);
          const [x, y, dx, dy] = [pos("x"), pos("y"), dir("x"), dir("y")];
          const size = Math.hypot(dx, dy) || 1;
          const [nx, ny] = [dy / size, -dx / size];
          const w = b.w + (c.w - b.w) * ease;
          const fall = (b.fall ?? 0) + ((c.fall ?? 0) - (b.fall ?? 0)) * ease;
          const reach = w * 1.9 + 60;
          // seen at a slant, a stretch that runs sideways looks narrower than one that runs toward the reader
          for (const s of [-reach, reach]) mesh.push(x + nx * s, y + ny * s * 0.6, s, w, v, fall);
          spine.push({ y, v });
          v += length / n;
        }
      }
      count = mesh.length / 6;
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh), gl.STATIC_DRAW);
      gl.useProgram(river.program);
      gl.uniform1f(river.at("total"), v);
    },
    /** How far the river has run when its head is at height `y` of the page. */
    reached(y: number) {
      let v = 0;
      for (const p of spine) if (p.y <= y) v = p.v;
      // past the last point the head has to leave the page, or its ragged edge would stay above the footer
      return y >= spine[spine.length - 1].y ? v + 600 : v;
    },
    /** The pointer is over this point of the page. */
    follow(x: number, y: number) {
      aim = [x, y];
      if (!hand || Math.hypot(x - hand[0], y - hand[1]) > 500) hand = aim;
    },
    touch(x: number, y: number) {
      tap = [x, y];
    },
    resize(width: number, height: number, density: number) {
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const [c, r] = [Math.ceil(width / CELL), Math.ceil(height / CELL) + 1];
      if (c !== cols || r !== rows) {
        [cols, rows] = [c, r];
        flatten();
      }
    },
    scenery(sea: [number, number], sun: Disc, rocks: Disc[], cliff: Falls, soft: number) {
      falls = cliff;
      stones = Array.from({ length: STONES }, (_, i) => (rocks[i] ? [rocks[i].x, rocks[i].y, rocks[i].r] : [0, 0, 0])).flat();
      gl.useProgram(river.program);
      gl.uniform2f(river.at("sea"), ...sea);
      gl.uniform3f(river.at("sun"), sun.x, sun.y, sun.r);
      gl.uniform3fv(river.at("stones"), stones);
      gl.uniform4f(river.at("falls"), falls.x, falls.lip, falls.foot, falls.w);
      gl.uniform1f(river.at("soft"), soft);
    },
    /** `plunge` is the clock of the waterfall and `surge` (0 to 1) how hard the reader is scrolling. */
    draw(f: { width: number; height: number; top: number; time: number; dt: number; flow: number; plunge: number; surge: number; front: number }) {
      if (ripples && f.dt > 0) ripple(f.top, f.time, f.dt, f.flow);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(river.program);
      gl.bindTexture(gl.TEXTURE_2D, sheets[0]);
      gl.uniform3f(river.at("view"), f.width, f.height, f.top);
      gl.uniform4f(river.at("lake"), 0, base * CELL + f.flow * DRIFT, 1 / (cols * CELL), 1 / (rows * CELL));
      for (const name of ["time", "flow", "plunge", "surge", "front"] as const) gl.uniform1f(river.at(name), f[name]);
      gl.blendEquation(gl.MAX);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, count);
      // the spray flies once the river has reached the foot of the cliff
      if (f.dt <= 0 || falls.foot < f.top - 200 || falls.foot > f.top + f.height + 300 || f.front < this.reached(falls.foot)) return;
      gl.useProgram(drops.program);
      gl.uniform3f(drops.at("view"), f.width, f.height, f.top);
      gl.uniform4f(drops.at("falls"), falls.x, falls.lip, falls.foot, falls.w);
      gl.uniform1f(drops.at("time"), f.time);
      gl.uniform1f(drops.at("scale"), canvas.width / f.width);
      gl.blendEquation(gl.FUNC_ADD);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.POINTS, 0, SPRAY);
    },
  };
}
