# CENTRAL-BRAIN MCP / API discovery

| Field | Value |
| --- | --- |
| Purpose | Record what CENTRAL-BRAIN actually implements, read from its source, so the Jabady AI Concierge integrates against facts |
| Scope | `C:\Users\All in one\ShipStudio\central-brain-agent-platform` at commit `2257973` (branch head on 2026-12-11) |
| Version | 1.0 |
| Status | VERIFIED from source; runtime behaviour NOT VERIFIED (the platform was not running, see §4) |
| Last updated | 2026-12-12 (update section at the end) |
| Related | [ADR-0001](adr/ADR-0001-model-provider-and-central-brain.md), [JABADY_REPOSITORY_AUDIT](JABADY_REPOSITORY_AUDIT.md) |

## 1. What CENTRAL-BRAIN is

A durable, audited **agent-run platform**. A product registers agents (by *tier*, never by model), workflows (a DAG of
agent and approval steps) and tools (HTTP callbacks to the product), then starts runs and reads their results.
Sources: `README.md`, `docs/API.md`, `packages/contracts/src/index.ts`, `apps/platform/src/core/*`.

It is **not** a chat-completion or embeddings API. There is no endpoint that takes a message list and returns or streams
a completion.

## 2. Capability matrix (from source)

| # | Capability | Status | Evidence |
| --- | --- | --- | --- |
| 1 | Model discovery | PARTIALLY IMPLEMENTED | Routes per tier come from the config file (`config/*.json`), readable through `GET /v1/execution-modes` and `GET /v1/runtimes`. Not discovered from providers |
| 2 | Model selection | IMPLEMENTED, by tier only | `Tier = fast \| strong \| critic` in contracts; agent definitions reject runtime/model (ADR-002) |
| 3 | Chat completion | NOT IMPLEMENTED as an API | Inference happens inside agent attempts (`core/worker.ts`) started by `POST /v1/runs`; no request/response completion endpoint |
| 4 | Streaming inference | PARTIALLY IMPLEMENTED | Model text is buffered and flushed into the run's audit events (`worker.ts` `flushText`), readable over SSE at `GET /v1/runs/:id/events`. Not token-level; webhooks and the project feed exclude text (`engine.ts` l.50, l.745) |
| 5 | Tool calling | IMPLEMENTED | Product tools of kind `read` or `propose` only, POSTed signed to the product endpoint (`docs/API.md` "Tools"). No side-effecting tool kind by design |
| 6 | Structured outputs | IMPLEMENTED | `output: { format: "json", schema }`; a failing result is retried, never stored as success |
| 7 | Conversation context | NOT IMPLEMENTED | No conversation/session entity in the API; each run gets `{ input, previousSteps }` |
| 8 | Embeddings | NOT IMPLEMENTED | No occurrence of "embedding" under `apps/` or `packages/` |
| 9 | MCP access | IMPLEMENTED for runtimes only | `POST /mcp/:token`, token bound to one attempt; API.md: "Not for products" |
| 10 | API-based execution | IMPLEMENTED | `POST /v1/runs` (Idempotency-Key required), `GET /v1/runs/:id`, cancel |
| 11 | Authentication | IMPLEMENTED | Project bearer key, admin key, HMAC-signed callbacks (`verifySignature` in `packages/client`) |
| 12 | Execution status | IMPLEMENTED | `GET /v1/runs/:id` with steps, outputs, usage; audit events |
| 13 | Usage reporting | IMPLEMENTED | `GET /v1/usage`; `costUsd` is `null` when unknown, with `attemptsWithUnknownCost` |
| 14 | Provider health | IMPLEMENTED (admin key) | `GET /admin/providers`; unprobed runtimes report `unknown` |
| 15 | Workflow orchestration | IMPLEMENTED | DAG steps, approval steps, holds, schedules, dead letters, redrive |

## 3. Licensing and routing rules that bind a public concierge

All VERIFIED in source:

- `licenceOf()` (`apps/platform/src/config.ts`) classifies `opencode-v2` and any `openai-compat` endpoint on
  `opencode.ai` as **`internal_only`**.
- `chooseRoute()` (`apps/platform/src/core/policy.ts`) refuses internal-only runtimes for any project with
  `usageClass: "customer"` and for scheduled work.
- `parseConfig()` refuses to load any internal-only runtime when `NODE_ENV=production`.
- `AGENTS.md` (founder rule, 2026-11-18, amended 2026-12-08): agent work runs on `opencode-v2` with OpenCode Go;
  a commercial route is permitted for unattended work but is **not configured yet**.
- `docs/adr/README.md` ADR-001 quotes the OpenCode terms: use limited to "your own internal use, and not on behalf of
  or for the benefit of any third party".

A website concierge answers members of the public, so it is customer work. **Today, CENTRAL-BRAIN has no route it is
permitted to use for it.** `config/production.example.json` shows the intended commercial route (`openai-compat` to
`https://api.anthropic.com/v1`), but it is an example, not a running configuration.

## 4. Runtime state observed on 2026-12-11

| Check | Result |
| --- | --- |
| `GET http://127.0.0.1:8787/health` | Connection refused: platform not running |
| Docker daemon | Not running (`dockerDesktopLinuxEngine` pipe absent) |
| OpenCode service on `127.0.0.1:4096` | No answer. The V2 adapter can also discover the service from a service file; that path was NOT VERIFIED |
| Public deployment of CENTRAL-BRAIN | None found. Compose publishes the API on `127.0.0.1:8787` only |

## 5. What this means for Jabady

1. CENTRAL-BRAIN cannot be the live chat model for jabady.vercel.app without (a) a commercial route configured,
   (b) a public, always-on deployment reachable from Vercel, and (c) acceptance that answers arrive as run results with
   batched text events rather than token streaming.
2. It provides no embeddings, so RAG embeddings must come from a provider configured in Jabady itself.
3. Where it fits well today: **asynchronous back-office workflows** with approval steps (for example, reviewing a
   project brief or drafting a follow-up before a person approves it), once a commercial route exists.

## Open questions

- Will CENTRAL-BRAIN be deployed publicly, and where? (UNKNOWN)
- Which commercial provider and key will back the customer route? (UNKNOWN)
- Is a token-streaming completion endpoint wanted in CENTRAL-BRAIN, or should live chat stay outside it? (UNKNOWN)

## Update 2026-12-12 (document 29 in the canonical set)

This discovery stands as written for commit 2257973. What changed since:

- **Runtime behaviour, now VERIFIED** against CENTRAL-BRAIN in Docker (production mode):
  - `/ready`;
  - project creation (`usageClass: customer`);
  - registration of tools, agents and workflows;
  - `/v1/runtimes` showing only commercial routes for a customer project;
  - `POST /v1/runs`;
  - the per-run event stream;
  - `GET /v1/runs/:id` with a provider's real 401 recorded as `run.failed`.
- **OpenCode V2 adapter:** VERIFIED live (real answer from `opencode-go/glm-5.3-flash`). It stays internal-only.
- **Decision:** ADR-0002 (A′) makes CENTRAL-BRAIN the concierge's principal brain on a commercial route.
- **Platform changes for this integration:** Docker and config only (commit 5f1cf0c on `feature/jabady-concierge-brain`). No platform source changed.
- **Current integration documents:** `central-brain/` (27, 28, 30, 31 and the 12 Priority 1 documents).

### Open questions

1. Hosting with HTTPS, and a real provider key, to verify successful inference.
