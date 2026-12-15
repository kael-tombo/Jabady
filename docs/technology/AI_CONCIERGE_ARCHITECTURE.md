# AI CONCIERGE ARCHITECTURE

12 December 2026 · Working revision 1 · Owner unassigned · Basis: transformation brief v1 and Jabady 9b54746 unless cited below.

Two surfaces share the public catalog. /concierge and /fr/concierge perform local matching over localized summaries with no provider, persistence or tool use. Detail links transfer a known title only. Show a small ranked set with maturity, link to source and route unresolved questions to contact. Search is lexical. Silence is safer than invention.

The existing launcher is separately feature flagged. buildCorpus supplies English catalog passages with original status and date. French queries use the existing expansion vocabulary. Keep BM25 when no embedding service is present. PostgreSQL vector matching filters approval, visibility and verification and checks the current version. Passage markup is escaped. Synchronization selects approved current chunks before external embedding. API and model policy still require separate live evaluation. See docs/jabady-ai-concierge/product for conversation, tool and consent contracts.
