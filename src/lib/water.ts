// The river: a ribbon mesh laid along a course measured on the page, painted by one fragment shader.
// No WebGL library: one program, one buffer.

/** A point of the course in page pixels. `w` is half the width of the water; `fall` is 1 where it drops. */
export type Reach = { x: number; y: number; w: number; fall?: number };
export type Disc = { x: number; y: number; r: number };
type Drop = { x: number; y: number; born: number; force: number };

const STONES = 6;
const DROPS = 8;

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

// The water is seen at a slant, as in a hanging scroll. Narrow, it is a stream: long hairs of current that follow the
// bed. As it widens it calms down into short level strokes, with banks made of the ends of those strokes, and from
// there to the open sea only depth and distance change.
const fragment = `#version 300 es
precision highp float;
in vec2 p;
in vec4 b;
uniform vec3 view;
uniform float time, flow, front, scale, soft, total;
uniform vec2 sea;               // top and bottom of the open water
uniform vec3 sun;
uniform vec3 stones[${STONES}];
uniform vec4 drops[${DROPS}];   // x, y, age, force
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

  // stones and drops ripple the surface; rings are flattened by the slant
  float ring = 0., glow = 0., mirror = 0., bump = 0.;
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
  for (int i = 0; i < ${DROPS}; i++) {
    float age = drops[i].z;
    if (age > 2.8) continue;
    float r = length((p - drops[i].xy) * vec2(1., 1.75));
    float reach = 8. + age * 78.;
    float amp = drops[i].w * exp(-age * 1.5);
    ring += amp * (line(r - reach, 1.7) + .6 * line(r - reach * .6, 1.3));
    bump += amp * sin((r - reach) * .3) * exp(-pow((r - reach) / 26., 2.));
  }

  // strokes, in three sizes, each drifting at its own pace
  vec2 m = vec2(p.x + 30. * (noise(vec2(Y / 80., time * .11)) - .5), Y + bump * 5.);
  float broad = fbm(vec2(m.x / 330. + 11., (m.y - flow * .34) / 30.));
  float mid = noise(vec2(m.x / 120. + time * .05, (m.y - flow * .42) / 6.5));
  float fine = noise(vec2(m.x / 46. - time * .07, (m.y - flow * .55) / 2.7));
  float stroke = broad * .5 + mid * .32 + fine * .18; // 0 to 1, around .5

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
    float q = s + (noise(vec2(v / 130. - time * .12, 4.)) - .5) * w * .7;
    float hair = noise(vec2(q / (w * .12 + 1.3), (v - flow * 1.9) / 170.));
    float comb = noise(vec2(q / (w * .045 + .8) + 9., (v - flow * 2.6) / 95.));
    float foam = noise(vec2(q / (w * .08 + 1.1) + 31., (v - flow * 2.2) / 52.));
    // its hairs break into short pieces before they turn
    if (lie > 0.) hair = mix(hair, noise(vec2(q / (w * .2 + 1.3), (v - flow * 1.4) / 26.)), lie * .7);
    if (lie > 0.) comb = mix(comb, noise(vec2(q / (w * .13 + .8) + 9., (v - flow * 1.6) / 13.)), lie * .8);
    float pool = fbm(vec2(s / (w * 1.5) + 4., (v - flow * .3) / 160.));
    float lean = clamp((noise(vec2(v / 330., 2.7)) - .5) * 3.4, -.8, .8);
    float dense = exp(-pow((s / w - lean) * 1.35, 2.));
    float brook = .1 + dense * (.2 + pool * .5) + (hair - .5) * .34 + (comb - .5) * .3;
    float edge = w * (.94 + .5 * (noise(vec2(v / 190., side * 5.3)) - .5)) + (hair * .5 + comb * .5 - .5) * w * .85 - abs(s);
    ink = mix(clamp(brook, .03, .8) * (.9 + .2 * noise(p * .6)), ink, calm);
    shine = mix(smoothstep(.66, .84, foam) * (.35 + dense * .6) + smoothstep(.74, .9, comb) * .35, shine, lie);
    inside = mix(smoothstep(-1., 1.5 + w * .14, edge), inside, bank);
    e = mix(edge, e, bank);
  }

  // the fall: the same water pulled straight by gravity
  if (fall > .001) {
    float drop = v - flow * 5.5;
    float veil = fbm(vec2(s / 4.6, drop / 230.));
    float thread = fbm(vec2(s / 2. + 20., drop / 350.));
    ink = mix(ink, smoothstep(.5, .78, veil) * .42 + smoothstep(.58, .74, thread) * .4, fall);
    shine = mix(shine, smoothstep(.52, .3, veil) * .9, fall);
  }

  // down to the floor
  float open = smoothstep(.02, .8, depth + (broad - .5) * .5 * (1. - depth) + (mid - .5) * .12 * (1. - depth));
  float floorInk = max(open, smoothstep(.8, .97, depth));
  ink = mix(ink, 1., floorInk);
  shine = mix(shine, smoothstep(.5, .78, stroke + (fine - .5) * .35) * .42 * (1. - smoothstep(.55, .95, depth)), smoothstep(.12, .5, open));

  ink = mix(ink, 1., clamp(mirror, 0., 1.) * .62 * smoothstep(.34, .56, mid * .6 + fine * .4));
  shine += clamp(ring, 0., 1.) * mix(.5, .4, open) + glow * smoothstep(.55, .75, fine) * .5;
  ink = mix(ink, 1., clamp(ring, 0., 1.) * .42 * (1. - open));

  // the paper drinks the river stroke by stroke
  float head = min(w, 130.);
  float nib = front - v - pow(min(abs(s) / (w + 1.), 1.4), 2.) * (8. + head * .5) + (noise(vec2(p.x / 90. + 5., Y / 5.5)) * .7 + noise(vec2(p.x / 30., Y / 2.2)) * .3 - .5) * (50. + head * 1.7);
  float tip = front - v - pow(min(abs(s) / (w + 1.), 1.5), 2.) * w * 1.6 + (noise(vec2(s / (w * .12 + 1.2) + 3., v / 70.)) - .5) * (40. + w * 1.8);
  float wet = mix(smoothstep(0., 40., tip), smoothstep(0., 24., nib), max(calm, fall));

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
    float sway = (noise(vec2(3., Y / 9. - time * .9)) - .5) * 30. + (noise(vec2(p.x / 260., Y / 30. - time * .45)) - .5) * 54.;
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
  color = vec4(rgb, alpha);
}`;

export function createWater(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const compile = (type: number, source: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, source);
    gl.compileShader(sh);
    return sh;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (!gl.isContextLost()) console.error("river shader:", program && gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    view: at("view"), time: at("time"), flow: at("flow"), front: at("front"), scale: at("scale"), soft: at("soft"), total: at("total"),
    sea: at("sea"), sun: at("sun"), stones: at("stones"), drops: at("drops"),
  };
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.enableVertexAttribArray(0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 24, 0);
  gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 8);
  // where the ribbon folds over itself on a tight bend the denser ink wins, instead of adding up
  gl.enable(gl.BLEND);
  gl.blendEquation(gl.MAX);

  let count = 0;
  let spine: { y: number; v: number }[] = [];
  const drops: Drop[] = [];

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
      gl.uniform1f(u.total, v);
    },
    /** How far the river has run when its head is at height `y` of the page. */
    reached(y: number) {
      let v = 0;
      for (const p of spine) if (p.y <= y) v = p.v;
      // past the last point the head has to leave the page, or its ragged edge would stay above the footer
      return y >= spine[spine.length - 1].y ? v + 600 : v;
    },
    drop(x: number, y: number, force: number, now: number) {
      drops.unshift({ x, y, force, born: now });
      drops.length = Math.min(drops.length, DROPS);
    },
    resize(width: number, height: number, density: number) {
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(u.scale, density);
    },
    scenery(sea: [number, number], sun: Disc, stones: Disc[], soft: number) {
      gl.uniform2f(u.sea, ...sea);
      gl.uniform3f(u.sun, sun.x, sun.y, sun.r);
      gl.uniform3fv(u.stones, Array.from({ length: STONES }, (_, i) => (stones[i] ? [stones[i].x, stones[i].y, stones[i].r] : [0, 0, 0])).flat());
      gl.uniform1f(u.soft, soft);
    },
    draw(width: number, height: number, top: number, time: number, flow: number, front: number) {
      gl.uniform3f(u.view, width, height, top);
      gl.uniform1f(u.time, time);
      gl.uniform1f(u.flow, flow);
      gl.uniform1f(u.front, front);
      gl.uniform4fv(u.drops, Array.from({ length: DROPS }, (_, i) => (drops[i] ? [drops[i].x, drops[i].y, time - drops[i].born, drops[i].force] : [0, 0, 9, 0])).flat());
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, count);
    },
  };
}
