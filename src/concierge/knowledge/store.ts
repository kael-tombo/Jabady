/**
 * Knowledge synchronization: writes the verified corpus to Postgres so that
 * (a) the admin can see what the concierge knows, versioned and dated, and
 * (b) chunks carry embeddings for vector retrieval (shared with the Python
 * backend). Unchanged documents are skipped by version hash.
 */
import { db } from '@/lib/db';
import { buildCorpus } from './corpus';
import { approved, chunkDocuments } from './index';
import { embeddingKey, embeddingProvider, toVectorLiteral } from './embeddings';
import { conciergeConfig, isLoopbackHost } from '../config';

export interface SyncResult {
  documents: number;
  created: number;
  updated: number;
  unchanged: number;
  removed: number;
  chunks: number;
  embedded: number;
  embeddingModel: string | null;
  embeddingError?: string;
  /** Set when no embedding provider is configured: vectors were not generated, and why. */
  embeddingSkipped?: string;
}

/**
 * Whether visitors' questions are really searched by meaning, and if not, why. Stored vectors prove nothing by
 * themselves: those of an older page version or another model are ignored by the search.
 */
export async function searchStatus(): Promise<{ mode: 'hybrid' | 'lexical'; currentChunks: number; problem?: string }> {
  const provider = embeddingProvider();
  if (!provider) return { mode: 'lexical', currentChunks: 0, problem: 'embeddings are not configured' };
  const chunks = chunkDocuments(buildCorpus());
  const rows = await db.$queryRawUnsafe<{ source_key: string; ordinal: number; version: string }[]>(
    `SELECT d.source_key, c.ordinal, d.version FROM knowledge_chunks c JOIN knowledge_documents d ON d.id = c.document_id
      WHERE c.embedding IS NOT NULL AND c.embedding_model = $1`, embeddingKey(provider));
  const stored = new Map(rows.map((r) => [`${r.source_key}#${r.ordinal}`, r.version]));
  const currentChunks = chunks.filter((c) => stored.get(c.id) === c.version).length;
  // Only a service on this machine is tried: a commercial one is paid per call, and health is public.
  if (isLoopbackHost(new URL(conciergeConfig().embeddings.baseUrl).hostname)) {
    try {
      await provider.embed(['ready?'], 'query');
    } catch {
      return { mode: 'lexical', currentChunks, problem: 'the local embedding service is not answering: npm run concierge:embeddings' };
    }
  }
  if (currentChunks < chunks.length) {
    return { mode: currentChunks ? 'hybrid' : 'lexical', currentChunks, problem: 'the index is out of date: npm run concierge:ingest' };
  }
  return { mode: 'hybrid', currentChunks };
}

export async function syncKnowledge(): Promise<SyncResult> {
  const docs = buildCorpus().filter(approved);
  const chunks = chunkDocuments(docs);
  const allowed = new Map(chunks.map(c => [c.id,c]));
  const result: SyncResult = { documents: docs.length, created: 0, updated: 0, unchanged: 0, removed: 0, chunks: chunks.length, embedded: 0, embeddingModel: null };

  const existing = new Map((await db.knowledgeDocument.findMany({ select: { id: true, sourceKey: true, version: true } })).map((d) => [d.sourceKey, d]));

  for (const d of docs) {
    const prev = existing.get(d.sourceKey);
    existing.delete(d.sourceKey);
    if (prev && prev.version === d.version) {
      result.unchanged += 1;
      continue;
    }
    const data = {
      collection: d.collection, title: d.title, url: d.url, language: d.language, version: d.version, owner: d.owner,
      approvalStatus: d.approvalStatus, verificationStatus: d.verificationStatus, accessClass: d.accessClass, lastUpdated: new Date(d.lastUpdated),
    };
    const docChunks = chunks.filter((c) => c.sourceKey === d.sourceKey);
    await db.$transaction(async (tx) => {
      const row = prev
        ? await tx.knowledgeDocument.update({ where: { id: prev.id }, data })
        : await tx.knowledgeDocument.create({ data: { sourceKey: d.sourceKey, ...data } });
      await tx.knowledgeChunk.deleteMany({ where: { documentId: row.id } });
      if (docChunks.length) {
        await tx.knowledgeChunk.createMany({
          data: docChunks.map((c) => ({ documentId: row.id, ordinal: c.ordinal, heading: c.heading, text: c.text })),
        });
      }
    });
    if (prev) result.updated += 1;
    else result.created += 1;
  }

  // Sources that no longer exist in the content are removed (chunks cascade).
  if (existing.size) {
    const del = await db.knowledgeDocument.deleteMany({ where: { id: { in: [...existing.values()].map((d) => d.id) } } });
    result.removed = del.count;
  }

  const provider = embeddingProvider();
  if (!provider) result.embeddingSkipped = conciergeConfig().embeddings.problem ?? 'no embedding provider configured';
  if (provider) {
    result.embeddingModel = embeddingKey(provider);
    try {
      const pending = await db.$queryRawUnsafe<{ id: string; text: string; source_key:string; ordinal:number; version:string }[]>(
        `SELECT c.id, c.text, d.source_key, c.ordinal, d.version FROM knowledge_chunks c JOIN knowledge_documents d ON c.document_id=d.id
         WHERE d.access_class='public' AND d.verification_status='verified' AND d.approval_status='approved'
           AND (c.embedding IS NULL OR c.embedding_model IS DISTINCT FROM $1)`,
        embeddingKey(provider),
      );
      for (let i = 0; i < pending.length; i += 32) {
        const batch = pending.slice(i, i + 32).filter(row => {
          const chunk=allowed.get(row.source_key+'#'+row.ordinal);
          return chunk && chunk.version===row.version && chunk.text===row.text;
        });
        if (!batch.length) continue;
        const vectors = await provider.embed(batch.map((b) => b.text), 'passage');
        for (let j = 0; j < batch.length; j++) {
          await db.$executeRawUnsafe(
            `UPDATE knowledge_chunks SET embedding = $1::vector, embedding_model = $2 WHERE id = $3`,
            toVectorLiteral(vectors[j]), embeddingKey(provider), batch[j].id,
          );
        }
        result.embedded += batch.length;
      }
    } catch (err) {
      result.embeddingError = err instanceof Error ? err.message : String(err);
    }
  }

  return result;
}
