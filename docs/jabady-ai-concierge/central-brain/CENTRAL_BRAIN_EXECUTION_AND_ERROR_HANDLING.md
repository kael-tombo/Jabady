# 30. CENTRAL-BRAIN execution and error handling

| Field | Value |
|---|---|
| Purpose | How a concierge run executes in CENTRAL-BRAIN, and how each kind of failure reaches the visitor |
| Scope | Run lifecycle, provider error classes, Jabady's mapping |
| Version | 1.0 |
| Status | VERIFIED from source. The provider-refusal path was also verified live (2026-12-12). |
| Last updated | 2026-12-12 |
| Sources | CENTRAL-BRAIN `apps/platform/src/core/engine.ts`, `core/worker.ts`, `runtimes/contract.ts` (`classifyProviderError`), `runtimes/openai-compat.ts`; Jabady `src/concierge/llm/central-brain.ts`, `agent/orchestrator.ts` |

## Run lifecycle

1. `POST /v1/runs` with `Idempotency-Key: jabady-turn-<AgentRun id>`. The run is created as `running` and the `run.created` event is recorded.
2. A worker claims the step (poll every `CB_POLL_MS`, 1 s by default) and holds a lease (`CB_LEASE_MS`).
3. `chooseRoute()` picks the first permitted route for the `strong` tier. For a `customer` project, only commercial runtimes qualify. It also skips open quota pools and paused or unhealthy runtimes. If nothing qualifies, the step waits or is refused (`route.refused`).
4. `attempt.started {tier, runtime, model, number}`. The runtime runs the model and tool loop (agent `maxSteps` 8, `maxExecutionSeconds` 120).
5. Text is recorded as `agent.text`, and tool calls as `agent.tool`.
6. The step ends as `step.succeeded` or `step.failed`, then the run as `run.succeeded`, `run.failed` or `run.cancelled`. Usage and cost are stored per attempt.

A crash mid-attempt shows up as `attempt.lease_expired`. The engine would retry, but the concierge agent has `maxRetries: 0`, so the step fails instead.

## Provider error classes (`classifyProviderError`)

| Kind | Typical cause | Platform reaction | Concierge outcome |
|---|---|---|---|
| `permanent` | 400, 401, 403, 404, invalid key, model not found | Step fails (no retry) | Honest failure (**verified live**: 401 "Invalid Anthropic API Key") |
| `transient` | 5xx, 408, network | Would retry; concierge has no retries | Honest failure |
| `rate_limited` | 429 | Backoff | Honest failure (no retries), or a wait within the turn timeout |
| `quota_exhausted` | Provider usage limit | Closes the quota pool until the window resets | Following turns: `route.refused` or a wait, then failure |
| `refused` | Provider content refusal | Step fails | Honest failure |

## Jabady's mapping (`llm/central-brain.ts`)

| Situation | Visitor sees | Stored |
|---|---|---|
| CENTRAL-BRAIN unreachable or rejects the run (`startRun` error) | `model_failed` message | Run failed, with reason; no assistant message |
| `route.refused` | `model_failed` | Run failed: "CENTRAL-BRAIN refused to route: …" |
| Run ends not `succeeded`, no text | `model_failed` | Run failed: "CENTRAL-BRAIN run <id> <status>: <error>" |
| Run ends not `succeeded`, after text | Partial text | Message stored; run failed with reason |
| Turn timeout (`CONCIERGE_LLM_TIMEOUT_MS`, 60 s) | `model_failed` | Run cancelled in CENTRAL-BRAIN; Jabady run failed "timed out" |
| Visitor aborts | Nothing more | Run cancelled in both |
| Event stream drops | Reconnect from the last event id (up to 3 times) | |

No failure is ever replaced by another model's answer.

## Unverified

- Rate-limit and quota behaviour live (not provoked).

## Open questions

1. Should transient errors before any text get one retry? That would need a separate pre-stream retry, since the platform's retry would repeat streamed text.

## Related

18, 27, 28, OBSERVABILITY_AND_TROUBLESHOOTING.md.
