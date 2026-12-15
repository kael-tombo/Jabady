// Paints the home hero's galaxy: an illustration inspired by Andromeda (M31), not a
// photograph and not survey data.
//   node scripts/galaxy.mjs
// galaxy-disk-*.webp  the spiral seen face-on. LivingGalaxy.tsx tilts and turns it on the GPU,
//                     once for the large galaxy and once for the small one in its heart.
// galaxy-still-*.webp the same scene at second 0, for the first paint, reduced motion and no WebGL.
// Both have a black background and are blended with "screen" over the page.
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const shape = JSON.parse(await readFile('src/ecosystem/galaxy-shape.json', 'utf8'));
const { sin, cos, exp, hypot, atan2, log, min, max, floor, pow, PI } = Math;
let seed = 31;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const smooth = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

const N = 256, table = Float32Array.from({ length: N * N }, rand);
const noise = (x, y) => {
  const xi = floor(x), yi = floor(y), fx = x - xi, fy = y - yi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const at = (a, b) => table[((b & 255) << 8) | (a & 255)];
  return (at(xi, yi) * (1 - u) + at(xi + 1, yi) * u) * (1 - v) + (at(xi, yi + 1) * (1 - u) + at(xi + 1, yi + 1) * u) * v;
};
const fbm = (x, y, o = 5) => { let s = 0, a = 0.5, n = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y); n += a; a *= 0.55; x = x * 2.03 + 17; y = y * 2.03 + 9; } return s / n; };

// ---------------------------------------------------------------- the face-on disk
const D = 1536, SPAN = shape.span; // the texture covers -SPAN..SPAN disk radii
const PITCH = 2 / Math.tan(0.24);  // two arms
const phase = (x, y, q) => 2 * atan2(y, x) + PITCH * log(q + 0.02);
const arm = (p, k) => pow(0.5 + 0.5 * cos(p), k);
const bend = (x, y) => 2.1 * (fbm(x * 3.5 + 40, y * 3.5 + 40, 3) - 0.5) + 0.7 * (fbm(x * 11 + 45, y * 11 + 45, 3) - 0.5);
const dustAt = (x, y, q, warp) => arm(phase(x, y, q) + warp - 1.25, 3.2)
  * (0.35 + 1.1 * smooth(0.38, 0.72, fbm(x * 17 + 90, y * 17 + 90, 5))) * smooth(0.06, 0.2, q) * (1 - smooth(0.75, 1.05, q));

const disk = new Float32Array(D * D * 3);
for (let j = 0; j < D; j++) for (let i = 0; i < D; i++) {
  const x = ((i + 0.5) / D * 2 - 1) * SPAN, y = ((j + 0.5) / D * 2 - 1) * SPAN, q = hypot(x, y);
  if (q > SPAN) continue;
  const warp = bend(x, y), cloud = fbm(x * 12 + 60, y * 12 + 60), fine = fbm(x * 42 + 30, y * 42 + 70, 4);
  const a = arm(phase(x, y, q) + warp, 1.7), ring = exp(-(((q - 0.56) / 0.1) ** 2));
  const fall = exp(-q / 0.5) * (1 - smooth(0.8, SPAN * 0.98, q));
  const light = fall * (0.36 + 1.35 * a * (0.45 + cloud) + 0.35 * ring * cloud);
  const young = fall * (a * a + 0.35 * ring) * smooth(0.48, 0.8, 0.55 * cloud + 0.45 * fine) * 2.8 * smooth(0.14, 0.4, q);
  const warm = 1 - smooth(0.12, 0.55, q), veil = exp(-2.2 * dustAt(x, y, q, warp)), k = (j * D + i) * 3;
  disk[k] = (light * (0.3 + 0.62 * warm) + young * 0.2) * pow(veil, 0.82);
  disk[k + 1] = (light * (0.5 + 0.2 * warm) + young * 0.82) * veil;
  disk[k + 2] = (light * (0.88 - 0.4 * warm) + young) * pow(veil, 1.12);
}
for (let n = 0; n < 60000; n++) { // resolved stars, mostly in the arms and out of the dust
  const q = -0.4 * log(rand() + 1e-6), t = rand() * 2 * PI, x = q * cos(t), y = q * sin(t), warp = bend(x, y);
  if (rand() < smooth(0.7, 1.1, q) || rand() > 0.15 + 0.85 * arm(phase(x, y, q) + warp, 1.7) || rand() < dustAt(x, y, q, warp)) continue;
  const e = 0.1 + 0.75 * pow(rand(), 5), w = 1 - smooth(0.12, 0.5, q);
  const k = (floor((y / SPAN + 1) / 2 * D) * D + floor((x / SPAN + 1) / 2 * D)) * 3;
  if (k < 0 || k + 2 >= disk.length) continue;
  disk[k] += e * (0.55 + 0.45 * w); disk[k + 1] += e * 0.88; disk[k + 2] += e * (1 - 0.3 * w);
}
const bytes = Buffer.alloc(D * D * 3);
for (let k = 0; k < disk.length; k++) bytes[k] = 255 * pow(1 - exp(-1.75 * disk[k]), 0.76);

// ---------------------------------------------------------------- the still: the shader's scene at second 0
const { width: W, height: H, radius: R, outer, inner } = shape;
const sample = (x, y, c) => {
  const u = (x / SPAN + 1) / 2 * D - 0.5, v = (y / SPAN + 1) / 2 * D - 0.5, i = floor(u), j = floor(v), fx = u - i, fy = v - j;
  if (i < 0 || j < 0 || i >= D - 1 || j >= D - 1) return 0;
  const at = (a, b) => bytes[((j + b) * D + i + a) * 3 + c];
  return (mix(mix(at(0, 0), at(1, 0), fx), mix(at(0, 1), at(1, 1), fx), fy)) / 255;
};
const plane = (x, y, g) => { const c = cos(g.angle), s = sin(g.angle); return [(x * c + y * s) / g.size, (-x * s + y * c) / g.tilt / g.size]; };
const out = Buffer.alloc(W * H * 3);
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
  const x = (i + 0.5 - W / 2) / R, y = (j + 0.5 - H / 2) / R;
  const [ox, oy] = plane(x, y, outer), [ix, iy] = plane(x, y, inner), oq = hypot(ox, oy), iq = hypot(ix, iy);
  const pocket = (1 - 0.93 * exp(-iq * iq * 1.5)) * smooth(0.05, 0.36, oq);
  const halo = 0.12 * exp(-oq * 3.2), lum = (sample(ix, iy, 0) + sample(ix, iy, 1) + sample(ix, iy, 2)) / 3;
  const core = 1.15 * exp(-iq / 0.1) + 0.3 * exp(-iq / 0.3), m = smooth(0.12, 0.62, iq);
  const gold = [1.5, 1.16, 0.72], teal = [0.36, 1.3, 1.36], warm = [1, 0.84, 0.58], sky = [0.32, 0.5, 0.8];
  const e = hypot((i - W / 2) / (W / 2), (j - H / 2) / (H / 2)), fade = 1 - smooth(0.8, 1, e);
  for (let c = 0; c < 3; c++) {
    const v = sample(ox, oy, c) * pocket + halo * sky[c] + lum * 1.25 * mix(gold[c], teal[c], m) + core * warm[c];
    out[(j * W + i) * 3 + c] = 255 * min(1, v * fade);
  }
}
const save = async (data, w, h, width, name, quality) =>
  console.log(name, (await sharp(data, { raw: { width: w, height: h, channels: 3 } }).resize(width).webp({ quality, effort: 6 }).toFile(`public/brand/${name}.webp`)).size);
await save(bytes, D, D, D, 'galaxy-disk-1536', 78);
await save(bytes, D, D, 768, 'galaxy-disk-768', 80);
await save(out, W, H, W, 'galaxy-still-2200', 82);
await save(out, W, H, 1100, 'galaxy-still-1100', 82);
