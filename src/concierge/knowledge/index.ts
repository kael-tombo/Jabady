/**
 * Chunking and lexical (BM25) index over the corpus.
 */
import type { Collection, CorpusDocument } from './corpus';
import { tokenize } from './text';

export interface Chunk {
  /** Stable id: `${sourceKey}#${ordinal}` */
  id: string;
  version: string;
  sourceKey: string;
  ordinal: number;
  collection: Collection;
  title: string;
  url: string;
  heading: string;
  /** Embedded/indexed text, prefixed with document title and heading for context. */
  text: string;
}

const MAX_CHARS = 1100;

/** Shared by indexing and synchronization. Unknown values fail closed. */
export function approved(d: CorpusDocument) {
  return d.approvalStatus === 'approved' && d.verificationStatus === 'verified' && d.accessClass === 'public';
}

export function chunkDocuments(docs: CorpusDocument[]): Chunk[] {
  const chunks: Chunk[] = [];
  for (const d of docs) {
    if (!approved(d)) continue;
    let ordinal = 0;
    for (const s of d.sections) {
      for (const piece of splitText(s.text)) {
        chunks.push({
          id: `${d.sourceKey}#${ordinal}`,
          version: d.version,
          sourceKey: d.sourceKey,
          ordinal,
          collection: d.collection,
          title: d.title,
          url: d.url,
          heading: s.heading,
          text: `${d.title} — ${s.heading}\n${piece}`,
        });
        ordinal += 1;
      }
    }
  }
  return chunks;
}

export function splitText(text: string): string[] {
  if (text.length <= MAX_CHARS) return [text];
  const out: string[] = [];
  let buf = '';
  for (const line of text.split('\n').flatMap(row => row.match(new RegExp(".{1," + MAX_CHARS + "}", "gsu")) ?? [''])) {
    if (buf && buf.length + line.length + 1 > MAX_CHARS) {
      out.push(buf);
      buf = '';
    }
    buf = buf ? `${buf}\n${line}` : line;
  }
  if (buf) out.push(buf);
  return out;
}

export class Bm25Index {
  private readonly docs: { chunk: Chunk; tf: Map<string, number>; len: number }[];
  private readonly df = new Map<string, number>();
  private readonly avgLen: number;

  constructor(chunks: Chunk[], private readonly k1 = 1.4, private readonly b = 0.7) {
    this.docs = chunks.map((chunk) => {
      // Title and heading count twice: they say what the passage is about.
      const tokens = [...tokenize(chunk.text), ...tokenize(`${chunk.title} ${chunk.heading}`)];
      const tf = new Map<string, number>();
      for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
      for (const t of tf.keys()) this.df.set(t, (this.df.get(t) ?? 0) + 1);
      return { chunk, tf, len: tokens.length };
    });
    this.avgLen = this.docs.reduce((s, d) => s + d.len, 0) / Math.max(1, this.docs.length);
  }

  /** Whether any passage contains this (tokenized) term. */
  has(term: string): boolean {
    return this.df.has(term);
  }

  get size() {
    return this.docs.length;
  }

  search(query: string, limit: number, collections?: Collection[]): { chunk: Chunk; score: number }[] {
    const terms = [...new Set(tokenize(query))];
    if (!terms.length) return [];
    const N = this.docs.length;
    const results: { chunk: Chunk; score: number }[] = [];
    for (const d of this.docs) {
      if (collections?.length && !collections.includes(d.chunk.collection)) continue;
      let score = 0;
      for (const t of terms) {
        const f = d.tf.get(t);
        if (!f) continue;
        const df = this.df.get(t) ?? 0;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        score += idf * ((f * (this.k1 + 1)) / (f + this.k1 * (1 - this.b + (this.b * d.len) / this.avgLen)));
      }
      if (score > 0) results.push({ chunk: d.chunk, score });
    }
    return results.sort((a, b) => b.score - a.score).slice(0, limit);
  }
}
