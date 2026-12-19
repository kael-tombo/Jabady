# 23. Jabady AI Concierge: RAG architecture

| Field | Value |
|---|---|
| Purpose | How knowledge is built, indexed and retrieved as evidence |
| Scope | `src/concierge/knowledge/*`, `scripts/concierge/ingest.ts`, `/api/v1/admin/knowledge/sync` |
| Version | 0.1 |
| Status | Describes the implementation. Lexical and vector paths VERIFIED locally (2026-12-19). No embedding host for production. |
| Last updated | 2026-12-12 |
| Sources | `knowledge/corpus.ts`, `knowledge/text.ts`, `knowledge/retrieve.ts`, `knowledge/embeddings.ts`, `knowledge/store.ts` |

## Corpus

`buildCorpus()` builds documents from the typed content modules that render the site (`src/content/*.ts`, `src/config/site.ts`). The corpus is therefore what the site publishes, nothing more. Collections:

company, services (capabilities, starter offers, design partner, engagement models), solutions, industries, portfolio (labelled demonstrations, Products & Labs), case_studies (status: none published), resources (insights, frontier with status label), faq, policies (how Jabady AI handles requests), contact.

The canonical business documents 01–16 are **not** in the corpus. They mix UNVERIFIED, PROPOSED and UNKNOWN material and await owner review.

## Indexing

- Documents are chunked by heading (`chunkDocuments`) and stored as `KnowledgeDocument` and `KnowledgeChunk`. Each document carries a content-hash version, approval and verification status, and an access class.
- **Embeddings (optional):**
  - Any commercial OpenAI-compatible `/embeddings` endpoint, configured with `CONCIERGE_EMBEDDINGS_*`. There is no default model.
  - Internal-only hosts (opencode.ai) are refused.
  - Vectors are validated (non-empty, consistent dimension).
  - Stored in an unsized pgvector column, keyed by `embeddingKey` = `provider/model`.
- `npm run concierge:ingest` or the admin sync. With no provider configured, ingest reports `embeddingSkipped` and exits with code 2. It never stores fake vectors.

- **A stored vector is used only if its page version is current.** After a content change, the old vectors are ignored until the next ingest. `searchStatus()` reports this in `/api/v1/health`.
- **Why pgvector and not Qdrant:** a few hundred passages, already in Postgres with their approval status, need no index and no second database to run, secure and keep in step. Reconsider at about 100,000 passages.

## Retrieval (`retrieve()`)

0. The query is cleaned first: injection phrases (the `screenInput` patterns) are removed, and an English question whose words are mostly absent from the site is treated as off topic and retrieves nothing. French is exempt, because the corpus is English. A glossary maps French terms and visitor synonyms (cost, start, chat…) to the site's words.
1. BM25 over the in-memory corpus (always available). Its score is normalised to 0..1 as `s/(s+6)`.
2. pgvector cosine search when a provider is configured and the chunks are embedded (exact scan; the corpus is a few hundred chunks).
3. Reciprocal rank fusion (K = 60) over a pool of 4 × topK.
4. Relevance threshold `CONCIERGE_RETRIEVAL_MIN_SCORE` (0.15) on max(lexical, cosine). Passages below it are not evidence.
5. topK = `CONCIERGE_RETRIEVAL_TOP_K` (6). Passages go into `<knowledge>` with numbers for citation.
6. The run records `retrievalMs` and `retrievalScore`; health reports indexed and embedded chunk counts.

## Unverified

- **Hybrid retrieval in production:** measured locally only (document 26); the live site has no embedding host.
- **Retrieval evaluation:** the owner's uncommitted `eval.test.ts` (dataset `evals/concierge/dataset.json`) failed 9 cases and the recall@6 ≥ 95% target on 2026-12-11. Passing since 2026-12-12 (eeaab5e): 27 of 27, recall@6 100% in each language, nothing retrieved for the off-topic and injection questions. Lexical retrieval only; no embeddings involved. See document 26.

## Open questions

1. Which embeddings provider and model to use (cost, EU data residency)?
2. Which approved sections of documents 01–16 should become retrievable, and with what label?

## Related

19, 24, 26, documents 01–16 (business corpus candidates).
