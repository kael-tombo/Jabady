/**
 * The founder archive, for the owner's own use only.
 *
 * The archive is a separate private repository. Its policy closes it to publication, and this
 * repository and the website are public, so nothing here copies archive text into the site:
 *  - It is read from a folder outside this repository (CONCIERGE_ARCHIVE_DIR) at run time.
 *  - It is searched only with CONCIERGE_BRAIN=claude-code, which answers the owner on this machine
 *    and is refused in production (config.ts) and for non-local requests (http.ts).
 *  - It is never written to the knowledge tables and never sent to an embedding provider.
 * Text that visitors may read goes through approved.ts instead.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { conciergeConfig } from '../config';
import { Bm25Index, splitText, type Chunk } from './index';
import { expandQuery } from './text';

/** Generated exercises repeat the same wording thousands of times; original records come first. */
const weightOf = (file: string) => (file.startsWith('27-') ? 0.45 : file.startsWith('26-') ? 0.7 : 1);

export function archiveDir(): string | null {
  const dir = process.env.CONCIERGE_ARCHIVE_DIR?.trim();
  const { llm, claudeCode } = conciergeConfig();
  return dir && llm.provider === 'claude-code' && !claudeCode.problem ? path.resolve(/* turbopackIgnore: true */ dir) : null;
}

/** Every document of the archive. Opening 10,000 files one by one takes minutes on Windows, so dev:owner bundles them first. */
function documents(dir: string): [file: string, raw: string][] {
  const bundle = process.env.JABADY_ARCHIVE_BUNDLE;
  if (bundle) return JSON.parse(readFileSync(/* turbopackIgnore: true */ bundle, 'utf8'));
  const files = (readdirSync(dir, { recursive: true }) as string[]).map((f) => f.replaceAll('\\', '/'))
    .filter((f) => f.endsWith('.md') && !f.split('/').some((part) => part.startsWith('.')));
  return files.map((file) => [file, readFileSync(/* turbopackIgnore: true */ path.join(dir, file), 'utf8')]);
}

function read(dir: string): Chunk[] {
  return documents(dir).flatMap(([file, source]) => {
    const raw = source.replace(/\r\n/g, '\n');
    const meta = /^---\n([\s\S]*?)\n---\n/.exec(raw);
    const field = (name: string) => new RegExp(`^${name}:\\s*(.+)$`, 'm').exec(meta?.[1] ?? '')?.[1].trim();
    const body = raw.slice(meta?.[0].length ?? 0);
    const title = /^#\s+(.+)$/m.exec(body)?.[1] ?? file;
    const status = [field('provenance'), field('maturity'), field('review_state')].filter(Boolean).join(', ');
    let ordinal = 0;
    return body.split(/^(?=##\s)/m).flatMap((section) => {
      const heading = /^##\s+(.+)$/m.exec(section)?.[1] ?? title;
      const text = section.replace(/^#{1,2}\s.+$/m, '').trim();
      if (text.length < 40) return [];
      return splitText(text).map((piece): Chunk => ({
        id: `archive:${file}#${ordinal}`, version: '', sourceKey: `archive:${file}`, ordinal: ordinal++, collection: 'archive',
        title, url: `archive:${file}`, heading, text: `${title} — ${heading}${status ? ` (${status})` : ''}\n${piece}`,
      }));
    });
  });
}

let cached: { dir: string; index: Bm25Index } | null = null;

/** Best archive passages, at most two per document. Empty unless the owner runs the chat locally. */
export function searchArchive(query: string, limit: number): { chunk: Chunk; score: number }[] {
  const dir = archiveDir();
  if (!dir) return [];
  if (cached?.dir !== dir) cached = { dir, index: new Bm25Index(read(dir)) };
  const perFile = new Map<string, number>();
  return cached.index.search(expandQuery(query), limit * 40)
    .map((r) => ({ chunk: r.chunk, score: r.score * weightOf(r.chunk.url.slice('archive:'.length)) }))
    .sort((a, b) => b.score - a.score)
    .filter(({ chunk }) => { const n = (perFile.get(chunk.url) ?? 0) + 1; perFile.set(chunk.url, n); return n <= 2; })
    .slice(0, limit);
}
