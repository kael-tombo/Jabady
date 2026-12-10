import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * The fossa mark as a data URL for next/og share images, which cannot fetch
 * from the site while it is being built. Its intrinsic aspect ratio is 172:160.
 */
export async function fossaMarkDataUrl() {
  const png = await readFile(join(process.cwd(), 'public/brand/fossa-mark.png'));
  return `data:image/png;base64,${png.toString('base64')}`;
}

export const FOSSA_MARK_RATIO = 172 / 160;
