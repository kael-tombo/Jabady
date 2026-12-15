# ADR-0001: Which system serves the concierge's live model calls, and where CENTRAL-BRAIN fits

| Field | Value |
| --- | --- |
| Status | **ACCEPTED**: option A, founder decision 2026-12-12. **Amended by ADR-0002** (same day): CENTRAL-BRAIN becomes the principal brain on a commercial route; option A stays as the default `CONCIERGE_BRAIN=anthropic` |
| Date | Proposed 2026-12-11, accepted 2026-12-12 |
| Evidence | [CENTRAL_BRAIN_MCP_API_DISCOVERY](../CENTRAL_BRAIN_MCP_API_DISCOVERY.md), [JABADY_REPOSITORY_AUDIT](../JABADY_REPOSITORY_AUDIT.md) |

## Context

The master prompt asks for CENTRAL-BRAIN to act as the concierge's model provider. Its source shows four obstacles to
that for a live, public chat:

1. **Licence.** Its only runtime allowed for agent work, `opencode-v2` on OpenCode Go, is `internal_only`. It is
   refused for `customer` projects and refused at boot in production (`policy.ts`, `config.ts`). No commercial route
   is configured.
2. **Shape.** It runs durable, queued workflow runs. It has no completion endpoint and no token streaming to products,
   and it holds no conversation state.
3. **Embeddings.** It has none.
4. **Reachability.** It runs on `127.0.0.1:8787` only. Vercel cannot reach it.

## Options

**A. The concierge calls a commercial provider directly for chat; CENTRAL-BRAIN handles async back-office workflows (recommended).**
Live chat uses the existing real Anthropic adapter, which streams tokens and reports the actual model and usage.
CENTRAL-BRAIN gets a `customer` project with a commercial route (`openai-compat` to a direct provider key, as in
`config/production.example.json`). It runs workflows that suit its design: brief review, follow-up drafting, then a
human approval step. Embeddings come from a commercial embedding provider configured in Jabady.
*Cost:* CENTRAL-BRAIN still needs a public deployment for the async part. Until then, that part is unavailable and
reported as such.

**B. All model calls go through CENTRAL-BRAIN.**
This needs a commercial route, a public always-on deployment, and either a new streaming completion endpoint in
CENTRAL-BRAIN or acceptance of run-based latency with batched text. It changes CENTRAL-BRAIN internals substantially,
and the prompt asks to avoid that unless justified.

**C. Direct provider only; no CENTRAL-BRAIN now.**
This is the simplest option, but it drops the reuse requirement.

## Consequences common to every option

- The mock provider is removed from runtime code and from tests (zero-fake policy). Tests that exercise model
  behaviour run against a real key and are reported BLOCKED when none is set.
- OpenCode Go stops serving the public concierge, both chat fallback and embeddings, because of its "internal use"
  terms. This reading follows CENTRAL-BRAIN ADR-001 and is not legal advice.

## Decision

**Option A** (founder, 2026-12-12).

- **Live chat:** the Jabady app calls the Anthropic API directly (`src/concierge/llm/anthropic.ts`). That is the only
  chat provider. With no key there is no provider at all, and the visitor gets an honest "unavailable" error.
- **Embeddings:** an explicitly configured commercial `openai-compatible` endpoint (`src/concierge/knowledge/embeddings.ts`).
  It has no default model, and internal-use-only hosts are refused in code (`isInternalOnlyHost`, `src/concierge/config.ts`).
- **CENTRAL-BRAIN:** runs asynchronous back-office workflows with approval steps through `@central-brain/client`, under
  a `customer` project with a commercial route. **Not implemented yet.** It needs a commercial route configured in
  CENTRAL-BRAIN and a deployment Vercel can reach. Until then it is reported as unavailable.

## Implementation record

| Date | Change | Evidence |
| --- | --- | --- |
| 2026-12-12 | Mock provider and OpenCode Go chat provider deleted; fallback chain removed | `src/concierge/llm/index.ts` |
| 2026-12-12 | Failed or unconfigured turns emit an `error` event with interface copy; no assistant message is stored; the visitor message is kept | `src/concierge/agent/orchestrator.ts` |
| 2026-12-12 | Run records keep the model named in the API response, and a cost of `null` when the model has no known price | `orchestrator.ts`, migration `20261212000000_agent_run_cost_unknown` |
| 2026-12-12 | Health reports `configured` providers and the last successful inference on record, never "online" | `src/app/api/v1/health/route.ts` |
| 2026-12-12 | Tests no longer use a stand-in model: policy is tested directly, live behaviour against the real API (skipped = BLOCKED without a key) | `__tests__/integration/agent.int.test.ts`, `live-model.int.test.ts` |
