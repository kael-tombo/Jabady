/**
 * Embedding provider: any commercial endpoint speaking the common
 * POST {baseUrl}/embeddings → { data: [{ embedding, index }] } shape
 * (OpenAI, Voyage AI, …), configured explicitly (ADR-0001). Internal-use-only
 * hosts are refused in config. With no provider configured, retrieval runs
 * lexical-only and ingestion reports that embeddings could not be generated;
 * no placeholder vectors are ever written.
 */
import { conciergeConfig } from '../config';

export interface EmbeddingProvider {
  id: string;
  model: string;
  embed(texts: string[]): Promise<number[][]>;
}

export function embeddingProvider(): EmbeddingProvider | null {
  const cfg = conciergeConfig().embeddings;
  if (cfg.provider !== 'openai-compatible') return null;
  const key = cfg.apiKey;
  return {
    id: `openai-compatible:${new URL(cfg.baseUrl).hostname}`,
    model: cfg.model,
    async embed(texts) {
      const out: number[][] = [];
      for (let i = 0; i < texts.length; i += 32) {
        const batch = texts.slice(i, i + 32);
        const res = await fetch(`${cfg.baseUrl}/embeddings`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ model: cfg.model, input: batch }),
          signal: AbortSignal.timeout(30_000),
        });
        if (!res.ok) throw new Error(`Embedding provider returned ${res.status}`);
        const json = (await res.json()) as { data?: { embedding: number[]; index?: number }[] };
        const data = json.data ?? [];
        if (data.length !== batch.length) throw new Error('Embedding provider returned an unexpected number of vectors');
        data.sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
        out.push(...data.map((d) => d.embedding));
      }
      const dim = out[0]?.length ?? 0;
      if (out.some((v) => !Array.isArray(v) || v.length === 0 || v.length !== dim)) {
        throw new Error('Embedding provider returned empty or inconsistent vectors');
      }
      return out;
    },
  };
}

/** pgvector literal: "[0.1,0.2,…]" */
export function toVectorLiteral(v: number[]): string {
  if (!v.every((x) => Number.isFinite(x))) throw new Error('Embedding contains non-finite values');
  return `[${v.join(',')}]`;
}

/**
 * What is stored in knowledge_chunks.embedding_model: provider host and model,
 * so vectors from a different provider or model are never compared with the
 * query and are re-embedded on the next sync.
 */
export function embeddingKey(p: EmbeddingProvider): string {
  return `${p.id}/${p.model}`;
}
