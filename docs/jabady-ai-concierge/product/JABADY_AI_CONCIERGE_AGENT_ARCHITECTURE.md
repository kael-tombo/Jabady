# 18. Jabady AI Concierge: agent architecture

| Field | Value |
|---|---|
| Purpose | How a visitor turn is processed, end to end |
| Scope | Orchestrator, providers, policy, retrieval, persistence |
| Version | 0.1 |
| Status | Describes the implementation (VERIFIED in code) |
| Last updated | 2026-12-12 |
| Sources | `src/concierge/agent/orchestrator.ts`, `llm/*`, `agent/policy.ts`, `knowledge/retrieve.ts`, `src/app/api/v1/chat/route.ts` |

## Components

```
Widget ─POST /api/v1/chat (SSE)─► chat route: origin guard, rate limits, size cap, conversation ownership (bearer token)
                                    └─► runTurn (orchestrator)
                                         1. locale detection, input screening (injection patterns → read-only turn)
                                         2. history window + store the visitor message
                                         3. providerChain(): the ONE brain CONCIERGE_BRAIN names, or none → "unavailable"
                                         4. retrieve(): BM25 + optional pgvector, RRF fusion, relevance threshold
                                         5. AgentRun row
                                         6. model loop (≤ maxSteps), tools via executeToolCall (policy)
                                         7. sources, assistant message, run finished (status, tokens, cost or null)
```

## The brains (one at a time)

| `CONCIERGE_BRAIN` | Provider | Tool loop | Reference |
|---|---|---|---|
| `anthropic` (default) | `llm/anthropic.ts`: the Anthropic Messages API, streaming, prompt caching | In Jabady's orchestrator | ADR-0001 |
| `central-brain` | `llm/central-brain.ts`: one CENTRAL-BRAIN run per turn | In CENTRAL-BRAIN; tools called back at `/api/v1/brain/tool` | ADR-0002 |
| `claude-code` (this machine only) | `llm/claude-code.ts`: one isolated Claude Code process per turn | In that process; tools run through the orchestrator's policy | ADR-0002 amendment 2 |

There is no fallback between them. A selected brain that is not configured yields `model_unavailable`.

## Event stream to the widget

`meta` (run id, provider, model, locale), `delta` (text), `tool` (name, status), `card` (brief, consent, approval, handoff, booking), `sources`, `done` (message id, unanswered, usage), or `error` (`model_unavailable` | `model_failed`).

## Failure handling (VERIFIED by integration tests)

| Situation | Behaviour |
|---|---|
| No brain configured | `llm.unavailable` audit; `model_unavailable`; visitor message kept; no run |
| Model fails before any text | Run `failed` with reason; `model_failed`; no assistant message |
| Model fails after some text | Text stored; run `failed` with reason |
| `max_tokens` during a tool call | The truncated tool input never runs |
| Visitor aborts | Run `cancelled`; on CENTRAL-BRAIN the run is cancelled too |

## Unverified

- Real-model behaviour on the CENTRAL-BRAIN route (no key).
- Performance under concurrent load: not measured.

## Open questions

1. Is the latency of the CENTRAL-BRAIN route acceptable for chat (KNOWN_LIMITATIONS L3)?

## Related

19, 20, 21, 23, 27 (CENTRAL-BRAIN integration architecture), 30 (execution and errors).
