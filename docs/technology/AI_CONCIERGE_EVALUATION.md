# AI CONCIERGE EVALUATION

12 December 2026 · Working revision 1 · Owner unassigned · Basis: transformation brief v1 and Jabady 9b54746 unless cited below.

Run npm test. src/ecosystem/catalog.test.ts tests every title in both languages against the top three guide matches, paired sitemap entries, graph validation, status and URL parity, no-match, availability, injection and multilingual examples. src/concierge/__tests__/publication.test.ts checks pending and private exclusions and escaped delimiters. The pre-existing evals/concierge/dataset.json exercises lexical retrieval with top-six checks. Include ordinary and ambiguous questions. A retrieval hit cannot establish generated answer accuracy.

Before enabling a model, independently score each factual clause against its URL, stage and language. Fail a release on confidential text, wrong service availability, forged citations or unauthorized action. Exercise stale embeddings, timeout, revocation, unauthenticated and expired sessions. Measure p50 and p95 wall time, errors, token cost per resolved question and unresolved fraction by language. No generation fees for local search. Do not infer live latency or zero backend cost from unit tests.
