/**
 * Embedding provider abstraction. OpenCode Go serves multilingual embedding
 * models (default qwen3-embedding-8b) on an OpenAI-compatible endpoint.
 * With no provider configured, retrieval runs lexical-only with glossary
 * expansion for French; it never pretends vectors exist.
 */
import { conciergeConfig } from '../config';

export interface EmbeddingProvider {
  id: string;
  model: string;
  embed(texts: string[]): Promise<number[][]>;
}

export function embeddingProvider(): EmbeddingProvider | null {
  const cfg = conciergeConfig().embeddings;
  if (cfg.provider !== 'opencode-go') return null;
  const key = process.env.OPENCODE_API_KEY;
  if (!key) return null;
  return {
    id: 'opencode-go',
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
      return out;
    },
  };
}

/** pgvector literal: "[0.1,0.2,…]" */
export function toVectorLiteral(v: number[]): string {
  if (!v.every((x) => Number.isFinite(x))) throw new Error('Embedding contains non-finite values');
  return `[${v.join(',')}]`;
}
