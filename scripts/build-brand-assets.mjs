#!/usr/bin/env node
/**
 * Builds the web brand assets from the brand kit sources in assets/brand/kit-v6/.
 *
 *   node scripts/build-brand-assets.mjs             round civet (B1), the site's choice
 *   node scripts/build-brand-assets.mjs b2-square   square civet (B2)
 *
 * Both shapes are active in the brand kit. To change the site's for good, change DEFAULT_SHAPE.
 *
 * The sources are unmodified copies from the private repository
 * kael-tombo/jabady-brand, folders kit-b1-…-v6-technology/ and kit-b2-…-v6-technology/. To move to a newer kit,
 * replace those files and re-run this script. Never redraw or recolour the logo
 * here: the kit has a version for each background.
 */
import sharp from 'sharp';
import { copyFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_SHAPE = 'b1-round';
const SHAPES = ['b1-round', 'b2-square'];
const shape = process.argv[2] ?? DEFAULT_SHAPE;
if (!SHAPES.includes(shape)) {
  console.error(`Unknown shape "${shape}". Use ${SHAPES.join(' or ')}.`);
  process.exit(1);
}
const KIT = join(ROOT, 'assets/brand/kit-v6', shape);
const PUBLIC = join(ROOT, 'public');
const NAVY = '#081426'; // --color-ink

const png = (image) => image.png({ compressionLevel: 9 });

async function main() {
  await mkdir(join(PUBLIC, 'brand'), { recursive: true });

  // Site logos, served as the kit's own vectors.
  await copyFile(join(KIT, 'jabady-technology_header_inverse.svg'), join(PUBLIC, 'brand/jabady-logo-dark.svg'));
  await copyFile(join(KIT, 'jabady-technology_header_couleur.svg'), join(PUBLIC, 'brand/jabady-logo-light.svg'));
  await copyFile(join(KIT, 'variante_logo-compact_inverse.svg'), join(PUBLIC, 'brand/jabady-logo-compact-dark.svg'));
  await copyFile(join(KIT, 'jabady-technology_symbole_inverse.svg'), join(PUBLIC, 'brand/jabady-symbol-dark.svg'));

  // Tab icons: the kit's thicker drawing for small sizes.
  await copyFile(join(KIT, 'favicon.ico'), join(PUBLIC, 'favicon.ico'));
  await copyFile(join(KIT, 'favicon-32.png'), join(PUBLIC, 'favicon-32.png'));
  await copyFile(join(KIT, 'jabady-technology_favicon.svg'), join(PUBLIC, 'favicon.svg'));

  // App icons. iOS rounds the corners itself and shows transparency as black, so its tile is filled.
  const appIcon = join(KIT, 'jabady-technology_app-icon.svg');
  await png(sharp(appIcon).resize(180, 180).flatten({ background: NAVY })).toFile(join(PUBLIC, 'apple-icon.png'));
  for (const size of [192, 512]) {
    await png(sharp(appIcon).resize(size, size)).toFile(join(PUBLIC, `icon-${size}.png`));
  }
  // Android masks icons to a circle; "maskable" icons keep the art inside the central 80%.
  const symbol = await sharp(join(KIT, 'jabady-technology_symbole_inverse.svg')).resize(300, 300).png().toBuffer();
  await png(
    sharp({ create: { width: 512, height: 512, channels: 4, background: NAVY } }).composite([{ input: symbol, gravity: 'centre' }]),
  ).toFile(join(PUBLIC, 'icon-maskable-512.png'));

  console.log(shape + ': brand assets written to public/ and public/brand/');
}

main().catch((err) => { console.error(err); process.exit(1); });
