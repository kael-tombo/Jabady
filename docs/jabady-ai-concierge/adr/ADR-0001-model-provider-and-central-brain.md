# ADR-0001: Which system serves the concierge's live model calls, and where CENTRAL-BRAIN fits

| Field | Value |
| --- | --- |
| Status | **PROPOSED**: awaiting the founder's decision |
| Date | 2026-12-11 |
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

Pending.
