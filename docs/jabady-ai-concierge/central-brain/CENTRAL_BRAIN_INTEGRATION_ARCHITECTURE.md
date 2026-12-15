# 27. CENTRAL-BRAIN integration architecture

| Field | Value |
|---|---|
| Purpose | The canonical description of how the Jabady AI Concierge integrates with CENTRAL-BRAIN |
| Scope | The integration boundary only. Platform internals are in CENTRAL-BRAIN's own docs. |
| Version | 1.0 |
| Status | Implemented (ADR-0002, ACCEPTED). Registration, routing and failure path VERIFIED against CENTRAL-BRAIN in Docker; real inference on the commercial route NOT VERIFIED. |
| Last updated | 2026-12-12 |
| Sources | Jabady commits 99c975e and efbde5d; CENTRAL-BRAIN commit 5f1cf0c; `src/concierge/brain/*`, `src/concierge/llm/central-brain.ts`, `src/app/api/v1/brain/tool/route.ts` |

## Summary

- Jabady is a **`customer` project** in CENTRAL-BRAIN. Each visitor turn is **one run** of the `jabady-concierge-turn` workflow (one agent step, `jabady-concierge`, tier `strong`).
- CENTRAL-BRAIN routes the run to a **commercially licensed** runtime (today Anthropic through openai-compat), runs the model and tool loop, and calls Jabady's tools back over **signed HTTP**.
- Jabady streams the run's `agent.text` events to the visitor and records the routed model and usage.
- Selected with `CONCIERGE_BRAIN=central-brain`. `anthropic` (direct, ADR-0001) remains the default and the rollback path. There is never a fallback between them.

The diagram, responsibilities and turn sequence are in [CENTRAL_BRAIN_ARCHITECTURE.md](CENTRAL_BRAIN_ARCHITECTURE.md). The wire contract is in [API_MCP_INTEGRATION_CONTRACT.md](API_MCP_INTEGRATION_CONTRACT.md).

## Design choices and why

| Choice | Reason |
|---|---|
| Product HTTP API, not MCP | CENTRAL-BRAIN's MCP endpoint serves runtimes with per-attempt tokens; products are not its clients |
| Tools stay in Jabady, called back | Consent, approvals, leads and bookings are Jabady's data and rules. One policy (`executeToolCall`) for both brains. |
| Definitions generated from Jabady's prompt and tool registry | The two brains cannot drift apart. `BRAIN_DEFINITION_VERSION` pins them. |
| `maxRetries: 0` on the chat agent | A retry would repeat text the visitor already saw |
| No change to platform source | "Do not modify CENTRAL-BRAIN internals unnecessarily": only Docker and config changed |
| OpenCode Go untouched and not used | Its terms and the platform's guards make it internal-only (OPENCODE_GO_INTEGRATION.md) |

## Verified

- CENTRAL-BRAIN accepted all 20 tools, the agent and the workflow, and re-registration is idempotent.
- The customer project sees only commercial `anthropic/*` routes.
- A turn was routed to `anthropic/claude-sonnet-5-5`. The real provider refusal (401, invalid key) became an honest Jabady failure.
- The tool callback is signed, bound to its turn and replay-safe (integration tests).

## Unverified

- A successful real answer through this path (no key).
- Behaviour under load and latency in production (no public deployment).

## Open questions

1. Where will CENTRAL-BRAIN be hosted with HTTPS?
2. When will a real key be provided, to close the live verification?

## Related

ADR-0002, 28, 29, 30, 31, CENTRAL_BRAIN_ARCHITECTURE.md, JABADY_INTEGRATION_GUIDE.md.
