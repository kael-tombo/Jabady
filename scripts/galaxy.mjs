// Draws the home hero's galaxy. An illustration inspired by Andromeda (M31): a tilted
// spiral with a warm core, blue arms and dark dust lanes. Not a photograph, not survey data.
//   node scripts/galaxy.mjs
// The image has a black background and is blended with "screen" over the page.
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

// Shared with src/ecosystem/GalaxyStars.tsx, whose moving stars follow the same disk.
const { width: W, height: H, angle, tilt, radius: R } = JSON.parse(await readFile('src/ecosystem/galaxy-shape.json', 'utf8'));
const { sin, cos, exp, hypot, atan2, log, min, max, floor, PI, ...rest } = Object.fromEntries(Object.getOwnPropertyNames(Math).map((k) => [k, Math[k]]));
const pow = rest.pow;
let seed = 31;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const gauss = () => Math.sqrt(-2 * log(rand() + 1e-9)) * cos(2 * PI * rand());
const smooth = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Value noise
const N = 256, table = Float32Array.from({ length: N * N }, rand);
const noise = (x, y) => {
  const xi = floor(x), yi = floor(y), fx = x - xi, fy = y - yi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const at = (a, b) => table[((b & 255) << 8) | (a & 255)];
  return (at(xi, yi) * (1 - u) + at(xi + 1, yi) * u) * (1 - v) + (at(xi, yi + 1) * (1 - u) + at(xi + 1, yi + 1) * u) * v;
};
const fbm = (x, y, o = 5) => { let s = 0, a = 0.5, n = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y); n += a; a *= 0.55; x = x * 2.03 + 17; y = y * 2.03 + 9; } return s / n; };

const ca = cos(angle), sa = sin(angle);
const PITCH = 2 / Math.tan(0.2); // two arms, wound about 11 degrees
const phase = (X, Y, r) => 2 * atan2(Y, X) + PITCH * log(r / R + 0.02);
const arm = (p, k) => pow(0.5 + 0.5 * cos(p), k);

// Noise is sampled in a less flattened plane than the disk, or every cloud smears into a streak.
const SOFT = 0.5;
const bend = (X, Y) => 2.1 * (fbm(X / 300, (Y * SOFT) / 300, 3) - 0.5) + 0.7 * (fbm(X / 90 + 5, (Y * SOFT) / 90, 3) - 0.5);

const px = new Float32Array(W * H * 3);
const add = (i, r, g, b) => { px[i] += r; px[i + 1] += g; px[i + 2] += b; };
const dustAt = (X, Y, r) => {
  const q = r / R, warp = bend(X, Y);
  const lane = arm(phase(X, Y, r) + warp - 1.25, 3.2);
  const threads = smooth(0.38, 0.72, fbm(X / 58, (Y * SOFT) / 58 + 80, 5));
  const near = 0.55 + 0.45 * smooth(-0.25, 0.3, Y / R); // the side nearer to us hides more light
  return lane * (0.35 + 1.1 * threads) * near * smooth(0.06, 0.2, q) * (1 - smooth(0.75, 1.05, q));
};

for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const dx = x - W / 2, dy = y - H / 2;
  const u = dx * ca + dy * sa, v = -dx * sa + dy * ca;
  const X = u, Y = v / tilt, r = hypot(X, Y), q = r / R, i = (y * W + x) * 3;
  const bulgeR = hypot(u, v / 0.62) / R;
  const bulge = 1.5 * exp(-bulgeR / 0.055) + 2.6 * exp(-((bulgeR / 0.018) ** 2)) + 0.42 * exp(-bulgeR / 0.15);
  let r0 = 0, g0 = 0, b0 = 0, veil = 1;
  if (q < 1.25) {
    const warp = bend(X, Y), p = phase(X, Y, r) + warp;
    const cloud = fbm(X / 85 + 9, (Y * SOFT) / 85, 5), fine = fbm(X / 24, (Y * SOFT) / 24 + 30, 4);
    const a = arm(p, 1.7), ring = exp(-(((q - 0.56) / 0.1) ** 2));
    const fall = exp(-q / 0.46) * (1 - smooth(0.82, 1.2, q));
    const disk = fall * (0.42 + 1.25 * a * (0.45 + cloud) + 0.35 * ring * cloud);
    const young = fall * (a * a + 0.35 * ring) * smooth(0.5, 0.82, 0.55 * cloud + 0.45 * fine) * 2.6 * smooth(0.14, 0.4, q);
    const warm = 1 - smooth(0.1, 0.5, q);
    r0 = disk * (0.3 + 0.62 * warm) + young * 0.2;
    g0 = disk * (0.52 + 0.2 * warm) + young * 0.82;
    b0 = disk * (0.86 - 0.36 * warm) + young * 1.0;
    veil = exp(-2.2 * dustAt(X, Y, r));
  }
  const bv = 0.45 + 0.55 * veil;
  // Dust absorbs blue more than red, which leaves the lanes brown.
  add(i, r0 * pow(veil, 0.82) + bulge * bv, g0 * veil + bulge * 0.83 * bv, b0 * pow(veil, 1.12) + bulge * 0.56 * pow(bv, 1.2));
}

const splat = (x, y, s, r, g, b) => {
  const n = Math.ceil(s * 3);
  for (let j = floor(y) - n; j <= floor(y) + n; j++) for (let k = floor(x) - n; k <= floor(x) + n; k++) {
    if (j < 0 || k < 0 || j >= H || k >= W) continue;
    const f = exp(-((k - x) ** 2 + (j - y) ** 2) / (2 * s * s));
    if (f > 0.01) add((j * W + k) * 3, r * f, g * f, b * f);
  }
};
// Stars in the disk, kept mostly where the arms are and out of the dust.
for (let n = 0; n < 90000; n++) {
  const r = -0.38 * R * log(rand() + 1e-6), t = rand() * 2 * PI, X = r * cos(t), Y = r * sin(t);
  const warp = bend(X, Y);
  if (rand() < smooth(0.7, 1.15, r / R)) continue;
  if (rand() > 0.15 + 0.85 * arm(phase(X, Y, r) + warp, 1.7) || rand() < dustAt(X, Y, r)) continue;
  const v = Y * tilt + gauss() * 5, q = r / R, e = 0.1 + 0.55 * pow(rand(), 6), w = 1 - smooth(0.12, 0.5, q);
  splat(W / 2 + X * ca - v * sa, H / 2 + X * sa + v * ca, 0.55 + rand() * 0.35, e * (0.55 + 0.45 * w), e * 0.88, e * (1 - 0.3 * w));
}
// Foreground stars of our own galaxy.
for (let n = 0; n < 1500; n++) { const e = 0.12 + 0.9 * pow(rand(), 7), w = rand(); splat(rand() * W, rand() * H, 0.6 + e * 0.6, e * (0.8 + 0.2 * w), e * 0.92, e * (1 - 0.15 * w)); }
for (let n = 0; n < 26; n++) { const x = rand() * W, y = rand() * H; splat(x, y, 1.5, 1.1, 1.15, 1.2); splat(x, y, 6, 0.07, 0.13, 0.15); }

const out = Buffer.alloc(W * H * 3);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const e = hypot((x - W / 2) / (W / 2), (y - H / 2) / (H / 2)), fade = 1 - smooth(0.78, 1, e); // no visible image edge
  for (let c = 0; c < 3; c++) { const i = (y * W + x) * 3 + c; out[i] = 255 * pow(1 - exp(-1.5 * px[i]), 0.92) * fade; }
}
const image = sharp(out, { raw: { width: W, height: H, channels: 3 } });
for (const w of [W, 1100]) console.log(w, (await image.clone().resize(w).webp({ quality: 84, effort: 6 }).toFile(`public/brand/galaxy-${w}.webp`)).size);
