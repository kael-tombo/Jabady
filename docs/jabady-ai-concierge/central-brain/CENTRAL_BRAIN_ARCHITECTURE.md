# Architecture: Jabady AI Concierge on CENTRAL-BRAIN (ADR-0002)

```
 Visitor ──► Jabady (Next.js on Vercel)                         CENTRAL-BRAIN (Docker)
             /api/v1/chat ─► orchestrator.runTurn                 ┌────────────────────────────┐
               │ screen input, store message, retrieve knowledge  │ API  /v1/runs  /events     │
               │ AgentRun row (Jabady's record of the turn)       │ Worker: claim step, lease  │
               └─► provider "central-brain" ──POST /v1/runs──────►│ chooseRoute(customer) ──►  │──► Anthropic API
                     ◄──── SSE agent.text / attempt.started ──────│   openai-compat runtime    │    (commercial)
             /api/v1/brain/tool ◄──── signed tool call (HMAC) ────│ ToolGateway                │
               │ verify signature, turn ↔ conversation, replay    │ Postgres: runs, events,    │
               └─ executeToolCall (same policy as direct path)    │ attempts, usage            │
                                                                  └────────────────────────────┘
```

## Responsibilities

| Concern | Owner |
|---|---|
| Model access, routing, licence rules, budgets, retries, attempt leases, run audit | CENTRAL-BRAIN |
| The tool loop: model, tool, model | CENTRAL-BRAIN (in the runtime) |
| System prompt and tool definitions | Jabady. Registered in CENTRAL-BRAIN by `brain-sync` from the same source as the direct path. |
| UI, FR/EN, input screening, rate limits | Jabady |
| Knowledge and retrieval | Jabady. Passages are passed in each turn's input. |
| Tool execution, consent, approvals, leads, briefs, booking, handoff | Jabady, through `executeToolCall` |
| Conversation history | Jabady. The earlier messages are passed in each turn's input. |

## One turn

1. Jabady stores the visitor message, retrieves passages and creates an `AgentRun`.
2. The provider sends `POST /v1/runs`:
   - workflow `jabady-concierge-turn` at the version set by `BRAIN_DEFINITION_VERSION`;
   - tenant: the conversation id;
   - input: `{correlationId: <AgentRun id>[:restricted], history, turn}`;
   - idempotency key: `jabady-turn-<AgentRun id>`.
3. CENTRAL-BRAIN routes the `strong` tier for this `customer` project. Only commercial runtimes qualify. It records `attempt.started {runtime, model}`.
4. The runtime calls the model. Text is flushed as `agent.text` events, which Jabady streams to the visitor.
5. Tool calls reach `POST /api/v1/brain/tool`:
   - The signature is checked.
   - The named turn must belong to the named conversation.
   - A repeat of the same idempotency key returns the stored result and runs nothing.
   - Otherwise the policy runs the tool.
   - The result is stored, so the streaming turn can show its card and sources.
6. When the run ends, Jabady reads the run's status and usage:
   - **Succeeded:** the answer is stored.
   - **Failed with no text:** the visitor gets the honest failure message and no answer is stored.
   - **Failed after text:** the run is marked failed with its reason.

## Not a second brain

Jabady keeps no model logic of its own on this path. The direct Anthropic provider exists only for `CONCIERGE_BRAIN=anthropic`, and the two are never chained.
