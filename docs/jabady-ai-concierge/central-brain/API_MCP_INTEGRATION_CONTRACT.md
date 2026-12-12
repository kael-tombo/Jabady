# API / MCP integration contract

Jabady uses CENTRAL-BRAIN's **product HTTP API**. It does not use MCP: `/mcp/:token` serves runtimes during an attempt, with a per-attempt token, and products are not clients of it.

## Adapter operations (`src/concierge/brain/client.ts`)

| Operation | CENTRAL-BRAIN call | Status |
|---|---|---|
| `healthCheck()` | `GET /ready` (5 s timeout; never throws) | Implemented; verified live |
| `getCapabilities()` | `GET /v1/execution-modes` and `GET /v1/runtimes` | Implemented; verified live |
| `discoverModels()` | Routes from `/v1/runtimes`: `{runtime, licence, tier, model}`. Nothing inferred. | Implemented; verified live |
| `generate` / `stream` | `startRun()` = `POST /v1/runs` (Idempotency-Key), then `streamRunEvents()` = SSE `GET /v1/runs/:id/events`, resuming from the last event id | Implemented. Failure path verified live; success path NOT VERIFIED (no key). |
| `getExecutionStatus()` | `GET /v1/runs/:id` (status, error, usage, steps) | Implemented; verified live |
| `cancelRun()` | `POST /v1/runs/:id/cancel` (on visitor abort or timeout) | Implemented; not exercised live |
| `generateWithTools` | Tools are **registered definitions** (`PUT /v1/tools/:name`) called back over signed HTTP, not passed per call | Implemented as registration plus callback; callback verified |
| `generateStructured` | **Not supported per call.** Structured output is a property of a registered agent (`output.format: "json"` plus a JSON Schema). | Not implemented: the concierge answers in text |

## Run request

```json
POST /v1/runs            Idempotency-Key: jabady-turn-<AgentRun id>
{ "workflow": {"id": "jabady-concierge-turn", "version": 1},
  "tenant": "<conversation id>",
  "input": { "correlationId": "<AgentRun id>[:restricted]", "history": [{"role":"user|assistant","content":"…"}], "turn": "<context/knowledge/visitor_message>" },
  "attended": true }
```

`attended: true` is truthful, because a visitor is present. The project is `customer`, so only commercial runtimes are eligible either way.

## Events Jabady reads

| Event | Use |
|---|---|
| `attempt.started {runtime, model}` | The model recorded on Jabady's `AgentRun`, as `runtime/model` |
| `agent.text {text}` | Streamed to the visitor |
| `agent.tool` | Triggers reading tool effects (cards, sources) |
| `route.refused` | Honest failure |
| `run.succeeded` / `run.failed` / `run.cancelled` | End; Jabady then reads `GET /v1/runs/:id` for the outcome and usage |

## Tool callback (CENTRAL-BRAIN to Jabady)

`POST {CENTRAL_BRAIN_CALLBACK_BASE_URL}/api/v1/brain/tool`

- **Headers:** `x-cb-timestamp` and `x-cb-signature`, where the signature is HMAC-SHA256 of `"${timestamp}.${rawBody}"` with the project signing secret. Calls more than 300 s old are refused.
- **Body:** `{idempotencyKey, tenant, runId, stepId, tool, input, correlationId}`.
- **Responses:**

| Status | When |
|---|---|
| 200 | `text/plain`: the text the model reads. Prefixed `ERROR: ` when the tool result is an error the model should act on. |
| 401 | Bad or expired signature |
| 403 | The turn does not belong to that conversation |
| 404 | CENTRAL-BRAIN is not the selected brain |
| 400 | Malformed body |

- **Replays:** a repeat of the same `idempotencyKey` returns the first result and runs nothing.

## Tool kinds

- `read`: Jabady's `autonomous` tools.
- `propose`: `conditional` (consent-gated) and `approval` tools. The side effect happens only after the visitor's consent or approval in Jabady's UI, enforced by Jabady's backend.

## Versioning

`BRAIN_DEFINITION_VERSION` (currently 1) pins the agent and workflow. CENTRAL-BRAIN versions are immutable. When the prompt or tools change, bump the version, then run `brain-sync`. Starting a run on an unregistered version fails with a 404, never with an older prompt.
