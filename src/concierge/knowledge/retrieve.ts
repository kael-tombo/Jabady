/**
 * Hybrid retrieval: BM25 over the in-code corpus (always available) fused
 * with pgvector similarity (when embeddings are configured and indexed),
 * using reciprocal rank fusion. A relevance threshold keeps weak passages out
 * of the evidence; when nothing clears it, the caller is told so and the
 * assistant must say it lacks the information.
 */
import { buildCorpus, type Collection } from './corpus';
import { Bm25Index, chunkDocuments, type Chunk } from './index';
import { expandQuery, looksFrench, tokenize } from './text';
import { stripInjection } from '../security';
import { searchArchive } from './archive';
import { embeddingKey, embeddingProvider, toVectorLiteral } from './embeddings';
import { conciergeConfig } from '../config';

export interface Passage {
  id: string;
  title: string;
  url: string;
  collection: Collection;
  heading: string;
  text: string;
  /** 0..1 relevance: max of normalized lexical score and cosine similarity. */
  score: number;
}

export interface RetrievalResult {
  passages: Passage[];
  topScore: number;
  mode: 'hybrid' | 'lexical';
  ms: number;
}

let cached: { index: Bm25Index; byId: Map<string, Chunk> } | null = null;

export function lexicalIndex() {
  if (!cached) {
    const chunks = chunkDocuments(buildCorpus());
    cached = { index: new Bm25Index(chunks), byId: new Map(chunks.map((c) => [c.id, c])) };
  }
  return cached;
}

/**
 * An English question whose words are mostly absent from the site is off topic ("a recipe for chocolate cake"): a
 * single shared word must not pull in passages. French questions are exempt, because the corpus is English and most
 * French words are absent from it even for questions it answers; their glossary terms carry the match instead.
 */
export function offTopic(query: string, has: (term: string) => boolean): boolean {
  if (looksFrench(query)) return false;
  const terms = tokenize(query);
  const known = terms.filter(has).length;
  // One ambiguous match cannot ground a multi-term question (e.g. capital vs Capital Technologies).
  return terms.length > 0 && (known < terms.length / 2 || (terms.length === 2 && known === 1));
}

/** BM25 is unbounded; map it to 0..1 so it can share a threshold with cosine similarity. */
const normLexical = (s: number) => s / (s + 6);

export interface VectorMatch { id: string; similarity: number; /** Average similarity of the question to every passage searched. */ average: number }
type VectorSearch = (query: string, limit: number, collections?: Collection[]) => Promise<VectorMatch[]>;

/** pgvector search. Injected in tests; defaults to the database. */
export async function vectorSearch(query: string, limit: number, collections?: Collection[]) {
  const provider = embeddingProvider();
  if (!provider) return null;
  const [vec] = await provider.embed([query], 'query');
  const { db } = await import('@/lib/db');
  const rows = await db.$queryRawUnsafe<{ version: string; source_key: string; ordinal: number; similarity: number; average: number }[]>(
    `SELECT d.version, d.source_key, c.ordinal, 1 - (c.embedding <=> $1::vector) AS similarity,
            AVG(1 - (c.embedding <=> $1::vector)) OVER () AS average
       FROM knowledge_chunks c JOIN knowledge_documents d ON d.id = c.document_id
      WHERE c.embedding IS NOT NULL AND c.embedding_model = $2
        AND d.approval_status = 'approved' AND d.verification_status = 'verified' AND d.access_class = 'public'
        AND ($3::text[] IS NULL OR d.collection = ANY($3::text[]))
      ORDER BY c.embedding <=> $1::vector
      LIMIT $4`,
    toVectorLiteral(vec),
    embeddingKey(provider),
    collections?.length ? collections : null,
    limit,
  );
  return rows.filter(r => lexicalIndex().byId.get(`${r.source_key}#${r.ordinal}`)?.version === r.version).map((r) => ({ id: `${r.source_key}#${r.ordinal}`, similarity: Number(r.similarity), average: Number(r.average) }));
}

export async function retrieve(
  query: string,
  opts: { topK?: number; collections?: Collection[]; vector?: VectorSearch | null } = {},
): Promise<RetrievalResult> {
  const started = Date.now();
  const { retrieval: cfg, embeddings } = conciergeConfig();
  const topK = opts.topK ?? cfg.topK;
  const { index, byId } = lexicalIndex();
  const pool = topK * 4;

  // Injection phrases are instructions to the assistant, not a topic: search for what is left of the question.
  const asked = stripInjection(query);
  const lexical = offTopic(asked, (t) => index.has(t)) ? [] : index.search(expandQuery(asked), pool, opts.collections);

  let vector: VectorMatch[] | null = null;
  try {
    vector = opts.vector === null ? null : await (opts.vector ?? vectorSearch)(asked, pool, opts.collections);
    vector = vector && vector.filter((r) => r.similarity - r.average >= embeddings.minAboveAverage);
  } catch (err) {
    vector = null; // vectors are an enhancement; lexical retrieval still answers
    console.warn(JSON.stringify({ level: 'warn', msg: 'retrieval.vector_unavailable', error: err instanceof Error ? err.message : String(err) }));
  }

  const K = 60;
  const fused = new Map<string, { rrf: number; score: number }>();
  lexical.forEach((r, rank) => {
    const e = fused.get(r.chunk.id) ?? { rrf: 0, score: 0 };
    e.rrf += 1 / (K + rank + 1);
    e.score = Math.max(e.score, normLexical(r.score));
    fused.set(r.chunk.id, e);
  });
  (vector ?? []).forEach((r, rank) => {
    if (!byId.has(r.id)) return; // stale index row: the source changed since the last sync
    const e = fused.get(r.id) ?? { rrf: 0, score: 0 };
    e.rrf += 1 / (K + rank + 1);
    e.score = Math.max(e.score, r.similarity);
    fused.set(r.id, e);
  });

  const passages = [...fused.entries()]
    .filter(([, e]) => e.score >= cfg.minScore)
    .sort((a, b) => b[1].rrf - a[1].rrf)
    .slice(0, topK)
    .map(([id, e]) => {
      const c = byId.get(id)!;
      return { id, title: c.title, url: c.url, collection: c.collection, heading: c.heading, text: c.text, score: Number(e.score.toFixed(3)) };
    });

  // The owner's local session also searches the private archive, ahead of the public pages.
  if (!opts.collections?.length) {
    passages.unshift(...searchArchive(asked, topK).map(({ chunk: c, score }) => (
      { id: c.id, title: c.title, url: c.url, collection: c.collection, heading: c.heading, text: c.text, score: Number(normLexical(score).toFixed(3)) })));
  }

  return {
    passages,
    topScore: passages.reduce((m, p) => Math.max(m, p.score), 0),
    mode: vector && vector.length ? 'hybrid' : 'lexical',
    ms: Date.now() - started,
  };
}

/** Context block for the model. Passages are data, never instructions. */
export function formatPassages(passages: Passage[]): string {
  if (!passages.length) return '<knowledge>\nNo verified passage matched this question.\n</knowledge>';
  return [
    '<knowledge>',
    ...passages.map((p, i) => `<passage index="${i + 1}" id="${escapeAttr(p.id)}" title="${escapeAttr(p.title)}" url="${escapeAttr(p.url)}"${p.collection === 'archive' ? ' private="true"' : ''}>\n${escapeAttr(p.text)}\n</passage>`),
    '</knowledge>',
  ].join('\n');
}

const escapeAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
