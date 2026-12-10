#!/usr/bin/env node
/**
 * Builds the web brand assets from the source artwork in assets/brand/source/.
 *
 *   node scripts/build-brand-assets.mjs
 *
 * The sources are raster images on an off-white background, with a generator
 * watermark in the bottom-right corner and (for the geometric mark) the words
 * "JABADY CONSULTING" underneath. Each head is cropped away from the text and
 * watermark, its background is removed, and the results are written to
 * public/brand/ (site images) and public/ (favicon and app icons).
 *
 * Background removal flood-fills from the crop's edges through pixels close to
 * the sampled background colour, so light areas inside the artwork (the eye
 * highlights) are never reached. Edge pixels get partial alpha and have the
 * background tint subtracted, so no pale fringe shows on the dark header.
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'assets/brand/source');
const OUT = join(ROOT, 'public/brand');
const NAVY = { r: 10, g: 22, b: 40 }; // --color-ink

/** Crop boxes in source pixels: just the head, clear of the wordmark and watermark. */
const SOURCES = {
  mark: { file: 'fossa-geometric.png', box: { left: 520, top: 150, width: 630, height: 570 } },
  mascot: { file: 'fossa-mascot.png', box: { left: 395, top: 95, width: 610, height: 600 } },
};

// Distance from the background colour: below LO is fully transparent, above HI fully opaque.
const LO = 26;
const HI = 70;

async function cutout({ file, box }) {
  const { data, info } = await sharp(join(SRC, file))
    .extract(box)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const px = (x, y) => (y * w + x) * 4;

  // Background colour: median of the border pixels.
  const border = [];
  for (let x = 0; x < w; x++) border.push(px(x, 0), px(x, h - 1));
  for (let y = 0; y < h; y++) border.push(px(0, y), px(w - 1, y));
  const median = (c) => border.map((i) => data[i + c]).sort((a, b) => a - b)[border.length >> 1];
  const bg = [median(0), median(1), median(2)];
  const dist = (i) => Math.hypot(data[i] - bg[0], data[i + 1] - bg[1], data[i + 2] - bg[2]);

  // Flood fill from the edges through near-background pixels.
  const seen = new Uint8Array(w * h);
  const stack = [];
  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const k = y * w + x;
    if (seen[k] || dist(k * 4) >= HI) return;
    seen[k] = 1;
    stack.push(k);
  };
  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
  while (stack.length) {
    const k = stack.pop();
    const x = k % w, y = (k / w) | 0;
    push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1);
  }

  for (let k = 0; k < w * h; k++) {
    if (!seen[k]) continue;
    const i = k * 4;
    const a = Math.min(1, Math.max(0, (dist(i) - LO) / (HI - LO)));
    if (a === 0) { data[i + 3] = 0; continue; }
    // Remove the background's contribution from the edge colour.
    for (let c = 0; c < 3; c++) data[i + c] = Math.min(255, Math.max(0, Math.round((data[i + c] - bg[c] * (1 - a)) / a)));
    data[i + 3] = Math.round(a * 255);
  }

  // Erode the alpha by one pixel: the source's anti-aliasing leaves a faint light
  // ring just inside the cut that reads as an outline on navy.
  const alpha = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++) alpha[k] = data[k * 4 + 3];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let m = alpha[y * w + x];
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          m = Math.min(m, nx < 0 || ny < 0 || nx >= w || ny >= h ? 0 : alpha[ny * w + nx]);
        }
      }
      data[(y * w + x) * 4 + 3] = m;
    }
  }

  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 1 }).png().toBuffer();
}

/** Square tile: the mark centred on a solid background with padding. */
async function tile(mark, size, { background, padding }) {
  const inner = Math.round(size * (1 - padding * 2));
  const fitted = await sharp(mark).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: fitted, gravity: 'centre' }])
    .png({ compressionLevel: 9, palette: true, quality: 95, dither: 0.6 })
    .toBuffer();
}

const ACCENT = '#38c6e6'; // --color-accent

/**
 * Small icon for browser tabs (16–48px). The full head with its neck and mane
 * turns to mush at this size, so the face is cropped tight, saturation is lifted
 * and edges sharpened. A rounded navy tile with a thin accent edge keeps it
 * visible on both light and dark tab bars.
 */
async function tabIcon(mark, size) {
  const { width: w, height: h } = await sharp(mark).metadata();
  // The face sits in the upper right of the mark: ears to chin, eye to snout.
  const face = await sharp(mark)
    .extract({ left: Math.round(w * 0.22), top: 0, width: Math.round(w * 0.78), height: Math.round(h * 0.74) })
    .toBuffer();
  const inner = Math.round(size * 0.82);
  const fitted = await sharp(face)
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' })
    .modulate({ saturation: 1.2, brightness: 1.06 })
    .sharpen({ sigma: size <= 32 ? 0.6 : 0.9 })
    .toBuffer();
  const r = Math.round(size * 0.22);
  const stroke = Math.max(1, Math.round(size / 32));
  const base = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">` +
      `<rect x="${stroke / 2}" y="${stroke / 2}" width="${size - stroke}" height="${size - stroke}" rx="${r}" ` +
      `fill="rgb(${NAVY.r},${NAVY.g},${NAVY.b})" stroke="${ACCENT}" stroke-opacity="0.55" stroke-width="${stroke}"/></svg>`,
  );
  // Clip the art to the rounded tile so nothing spills past the corners.
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}"/></svg>`);
  return sharp(base)
    .composite([
      { input: fitted, gravity: 'centre' },
      { input: mask, blend: 'dest-in' },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** A .ico file holding PNG images, which every current browser reads. */
function ico(pngs) {
  const header = Buffer.alloc(6 + 16 * pngs.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = header.length;
  pngs.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, e);
    header.writeUInt8(size >= 256 ? 0 : size, e + 1);
    header.writeUInt16LE(1, e + 4); // colour planes
    header.writeUInt16LE(32, e + 6); // bits per pixel
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...pngs.map((p) => p.data)]);
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const mark = await cutout(SOURCES.mark);
  const mascot = await cutout(SOURCES.mascot);

  // Site images. 2x of their largest rendered size; WebP for the page, PNG for email and fallback.
  await sharp(mark).resize({ height: 160 }).webp({ quality: 90, alphaQuality: 100 }).toFile(join(OUT, 'fossa-mark.webp'));
  await sharp(mark).resize({ height: 512 }).png({ compressionLevel: 9, palette: true, quality: 95, dither: 0.6 }).toFile(join(OUT, 'fossa-mark.png'));
  await sharp(mascot).resize({ height: 720 }).webp({ quality: 88, alphaQuality: 100 }).toFile(join(OUT, 'fossa-mascot.webp'));

  // Icons: the mark on the site navy, matching the manifest theme colour.
  const navy = { ...NAVY, alpha: 1 };
  // Tab icons: a face-only crop built for small sizes, as PNG and as a multi-size .ico.
  const tabs = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await tabIcon(mark, size) })));
  await writeFile(join(ROOT, 'public/favicon-32.png'), tabs[1].data);
  await writeFile(join(ROOT, 'public/favicon.ico'), ico(tabs));
  await sharp(await tile(mark, 180, { background: navy, padding: 0.1 })).toFile(join(ROOT, 'public/apple-icon.png'));
  for (const s of [192, 512]) {
    await sharp(await tile(mark, s, { background: navy, padding: 0.1 })).toFile(join(ROOT, `public/icon-${s}.png`));
  }
  // Android masks icons to a circle; "maskable" icons keep the art inside the central 80%.
  await sharp(await tile(mark, 512, { background: navy, padding: 0.2 })).toFile(join(ROOT, 'public/icon-maskable-512.png'));

  console.log('Brand assets written to public/ and public/brand/');
}

main().catch((err) => { console.error(err); process.exit(1); });
