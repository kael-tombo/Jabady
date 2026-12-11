/**
 * Re-index the verified knowledge corpus (and embeddings, if configured) into Postgres.
 *   npm run concierge:ingest
 * Uses DATABASE_URL from the environment / .env.
 */
import { syncKnowledge } from '@/concierge/knowledge/store';
import { db } from '@/lib/db';

syncKnowledge()
  .then((r) => {
    console.log(JSON.stringify(r, null, 2));
    if (r.embeddingError) process.exitCode = 1;
    // Documents were indexed, but RAG over vectors cannot work: say so and fail.
    if (r.embeddingSkipped) {
      console.error(`Embeddings NOT generated: ${r.embeddingSkipped}. Retrieval stays lexical-only until a provider is configured.`);
      process.exitCode = 2;
    }
  })
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
