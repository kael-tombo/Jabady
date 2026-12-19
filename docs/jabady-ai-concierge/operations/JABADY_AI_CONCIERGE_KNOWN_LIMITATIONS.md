# 36. Jabady AI Concierge: known limitations

| Field | Value |
|---|---|
| Purpose | One list of what does not work, is not verified, or is missing |
| Scope | The whole concierge. CENTRAL-BRAIN-specific items are detailed in `central-brain/KNOWN_LIMITATIONS.md`. |
| Version | 0.1 |
| Status | Current as of 2026-12-12 |
| Last updated | 2026-12-12 |
| Sources | Documents 17–35; audit `JABADY_REPOSITORY_AUDIT.md` (C1–C12); test runs of 2026-12-12 |

| # | Limitation | Evidence | Impact |
|---|---|---|---|
| K1 | The Anthropic API route has never answered: no key. A real model has answered through Claude Code on the owner's machine (2026-12-12) | Document 26 | The success path is proven locally, not on the route visitors use (US-10) |
| K2 | CENTRAL-BRAIN is not publicly hosted | DOCKER_DEPLOYMENT.md | Production must use `CONCIERGE_BRAIN=anthropic` for now |
| K3 | ~~The retention job is not scheduled~~ Resolved 2026-12-12: `vercel.json` runs it daily at 03:00 UTC | Document 21 | Runs only once `CRON_SECRET` is set in Vercel (production deployments only); first scheduled run NOT VERIFIED |
| K4 | ~~The privacy policy omits the concierge~~ Resolved 2026-12-12 in `src/app/legal/privacy/page.tsx` (C12) | `privacy.test.ts` | Needs the owner's (and ideally a lawyer's) approval before go-live. The policy does not describe CENTRAL-BRAIN storage, because production uses the direct Anthropic brain (K2). Before setting `CONCIERGE_BRAIN=central-brain` in production, add that storage and its retention (`CB_TEXT_RETENTION_DAYS`) to the policy. |
| K5 | ~~Rate limits are in memory, per Vercel instance~~ Resolved 2026-12-12: shared Postgres counter (`rate_limits`), one atomic upsert per request | `src/lib/rate-limit.ts`, `rate-limit.int.test.ts` | If the database is unreachable, a request falls back to the per-instance counter (logged as `rate_limit.shared_unavailable`) |
| K6 | ~~No embeddings provider: retrieval is lexical only~~ Resolved locally 2026-12-19: hybrid search on pgvector with a local model (`npm run concierge:local`) | Document 26 | The live site still has no host for the model (K16) |
| K7 | ~~Retrieval evaluation fails 9 cases~~ Resolved 2026-12-12: 27 of 27 | 194acb1, eeaab5e | The dataset has 27 questions; more real visitor questions are needed to trust the figure |
| K8 | The answer evaluation (30 questions, 6 journeys; 36 of 36 on 2026-12-12) is run by hand, not in CI | Document 26 | A regression goes unseen until someone runs it |
| K9 | Business knowledge is published site content (UNVERIFIED); prices, terms and legal details UNKNOWN | Documents 01–16 | The assistant correctly declines those topics |
| K10 | Booking, email and notification integrations never exercised with real accounts | Document 20 | Unknown production behaviour |
| K11 | CENTRAL-BRAIN route: higher latency, no retry. (The cost limit that was inert without prices now fails closed, and the example config is priced: CENTRAL-BRAIN feature/jabady-concierge-brain 5f1d0f8) | central-brain/KNOWN_LIMITATIONS.md, document 31 | Slower, burstier answers |
| K12 | ~~Integration tests are not in CI~~ Resolved 2026-12-12: CI job `integration` on `pgvector/pgvector:pg16` (5ed7666) | `.github/workflows/ci.yml` | First CI run NOT VERIFIED (runs on the pull request) |
| K13 | A separate "Python backend" option (`NEXT_PUBLIC_CONCIERGE_API_BASE`) is unaudited (C10) | Audit | Do not enable it until audited |
| K15 | A CENTRAL-BRAIN platform needs definition version 2 registered (`npm run concierge:brain-sync`); done on the owner's machine only | `brain/definitions.ts` | That route fails with 404 until then |
| K16 | Search by meaning needs the local service and an index that matches the pages. `npm run concierge:local` takes care of both | `scripts/concierge/local.mjs` | Otherwise the search uses words only; health (`knowledge.search`) and the log now say so. The live site has no host for the model. |
| K14 | OpenCode Go cannot serve visitors | ADR-0002 | By decision |

## Open questions

1. Which of K1–K8 must be closed before production enablement? Proposed: K1 (a real model answering), plus the owner's approval of the K4 policy text.

## Related

All of 17–35; central-brain/KNOWN_LIMITATIONS.md.
