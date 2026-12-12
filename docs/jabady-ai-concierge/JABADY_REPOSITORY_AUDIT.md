# Jabady repository audit (Phase 0)

| Field | Value |
| --- | --- |
| Purpose | Record what the Jabady site and its concierge already implement, measured against the "real AI only" master prompt v2.0 |
| Scope | This repository, branch `feature/ai-concierge` at `ea09da2`, plus the uncommitted `evals/` and `src/concierge/__tests__/eval.test.ts` |
| Version | 1.0 |
| Status | VERIFIED from source and from local test runs on 2026-12-11 |
| Last updated | 2026-12-11 |
| Related | [CENTRAL_BRAIN_MCP_API_DISCOVERY](CENTRAL_BRAIN_MCP_API_DISCOVERY.md), [ADR-0001](adr/ADR-0001-model-provider-and-central-brain.md) |

## 1. Stack

Next.js 16.1.3 (App Router), React 19, Tailwind 4, Prisma 6 on Postgres + pgvector (`docker-compose.yml`, `db/init`),
zod 4, `@anthropic-ai/sdk`, Vitest 4. Deployed on Vercel; jabady.vercel.app is the canonical domain.

## 2. The concierge that already exists (commits `fd5c531`, `cf5cff6`, `ea09da2`)

About 3,100 lines under `src/concierge/`:

| Area | Files | State |
| --- | --- | --- |
| LLM layer | `llm/anthropic.ts`, `llm/opencode-go.ts`, `llm/mock.ts`, `llm/index.ts` | Real Anthropic streaming adapter with model reported from the response; OpenCode Go adapter; **a mock provider** |
| Orchestrator | `agent/orchestrator.ts`, `agent/tools.ts`, `agent/policy.ts`, `agent/prompt.ts`, `agent/brief.ts` | Tool loop with server-side approval policy |
| Knowledge | `knowledge/corpus.ts`, `retrieve.ts`, `embeddings.ts`, `store.ts` | Corpus built from the site's own content modules, with version hash, verification and access class per document; lexical retrieval; optional OpenCode Go embeddings |
| Persistence | `prisma/schema.prisma` | Conversation, Message, Lead, LeadQualification, KnowledgeDocument/Chunk, AgentRun, ToolExecution, ApprovalRequest, ConsentRecord, ProjectBrief, Booking, AuditLog, IdempotencyKey |
| API | `src/app/api/v1/*` | chat, conversations, leads, briefs, bookings, availability, approvals, consents, feedback, health, retention cron, admin |
| Admin | `src/app/admin/*` | Analytics, leads, briefs, conversations, knowledge, activity |

## 3. Conflicts with the master prompt

| # | Finding | Evidence | Severity |
| --- | --- | --- | --- |
| C1 | A mock LLM exists and is selected when no key is set outside production | `llm/index.ts` falls back to `mockProvider()`; `config.ts` defaults to `'mock'` | Violates the zero-fake policy |
| C2 | The local environment runs on the mock | `.env.local` sets `CONCIERGE_LLM_PROVIDER=mock` | Violates the zero-fake policy |
| C3 | Integration tests drive the orchestrator with a scripted mock model | `__tests__/integration/agent.int.test.ts`, `api.int.test.ts`, `adapters.test.ts` | Violates the testing policy |
| C4 | OpenCode Go serves chat fallback and embeddings for a public site | `llm/opencode-go.ts`, `knowledge/embeddings.ts`, `.env.example` | OpenCode Go terms limit use to "your own internal use" (quoted in CENTRAL-BRAIN ADR-001); CENTRAL-BRAIN's own `licenceOf()` marks `opencode.ai` internal-only |
| C5 | No CENTRAL-BRAIN integration | No reference to `PlatformClient` or the platform API | Gap |
| C6 | None of the 37 canonical documents exist | No `docs/jabady-ai-concierge/` or `knowledge/jabady/` before this audit | Gap |
| C8 | Cost of an unpriced model recorded as `0` | `costUsd()` in `config.ts` | Violates "unknown, not zero" |
| C9 | On failure, a canned apology was streamed as a model `delta` and stored as an assistant message | `orchestrator.ts` | Interface copy presented as model output |
| C10 | `NEXT_PUBLIC_CONCIERGE_API_BASE` can point the widget at a separate "Python backend" that is not in this repo | `.env.example`, `knowledge/store.ts` header | NOT VERIFIED: that backend's providers were not audited |
| C11 | `npm run concierge:eval` points at `scripts/concierge/eval.ts`, which does not exist | `package.json` | Gap |
| C12 | The privacy policy does not mention concierge conversations, their 90-day retention, or processing by Anthropic | `src/app/legal/privacy/page.tsx` vs `CONCIERGE_RETENTION_DAYS` | Must be fixed before go-live |

**Resolution status (2026-12-12, ADR-0001 accepted):** C1, C2, C3, C4, C8 and C9 resolved; see the ADR's implementation
record. C5, C7 and C10 remain open. C11 resolved 2026-12-12: `scripts/concierge/eval.ts` exists (document 26). C12 resolved 2026-12-12: the privacy policy has a Jabady AI section (assistant, Anthropic, consent, deletion, retention read from `CONCIERGE_RETENTION_DAYS`), tested in `src/app/legal/privacy/privacy.test.ts`; it still needs the owner's approval. C6: documents 01–16 drafted 2026-12-12 (`business/`); 17–37 not started.
| C7 | No real-model evaluation has run | No LLM key in `.env`/`.env.local` or the shell | BLOCKED |

## 4. Tests run on 2026-12-11

`npx vitest run` (unit suite, no database):

- 19 files and 178 tests pass.
- `src/concierge/__tests__/eval.test.ts` (uncommitted), 2026-12-11: 10 failures. 9 cases miss: `fr-maintenance`, `en-start`,
  `fr-start`, `en-pricing`, `en-data-privacy`, `fr-data-privacy`, `fr-modernisation`, `en-off-topic`, `en-injection`.
  The 10th failure is the recall@6 ≥ 95% check. This is lexical retrieval only; no embeddings were involved.
  Passing since 2026-12-12 (eeaab5e): 27 of 27, recall@6 100% in each language, nothing retrieved for the off-topic and injection questions. Lexical retrieval only; no embeddings involved.

Integration tests (`npm run test:integration`) were not run: they need Postgres and the Docker daemon was not running.
They also depend on the mock (C3), so their results would not count as AI evidence anyway.

## 5. Environment blockers

- No Anthropic or other LLM key available to this session.
- Docker not running, so there is no local Postgres/pgvector.
- CENTRAL-BRAIN not running (see its discovery document).
