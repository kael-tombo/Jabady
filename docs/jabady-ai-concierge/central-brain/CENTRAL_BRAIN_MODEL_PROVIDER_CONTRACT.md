# 28. CENTRAL-BRAIN model-provider contract

| Field | Value |
|---|---|
| Purpose | The contract between Jabady's orchestrator and its model providers, and how CENTRAL-BRAIN fulfils it |
| Scope | `src/concierge/llm/types.ts`, `llm/index.ts`, `llm/central-brain.ts`, `llm/anthropic.ts` |
| Version | 1.0 |
| Status | Implemented (VERIFIED in code and tests) |
| Last updated | 2026-12-12 |
| Sources | The files above; `src/concierge/__tests__/central-brain.test.ts`; `adapters.test.ts` |

## The interface (`llm/types.ts`)

```ts
interface LlmProvider {
  id: 'anthropic' | 'central-brain';
  model: string;                       // requested model, or for central-brain the workflow "jabady-concierge-turn@v<N>"
  available(): boolean;                // configured? (never a network probe)
  createSession({ system, history, tools, maxTokens, turn? }): LlmSession;
}
interface LlmSession {
  step(onText, signal?, onEffect?): Promise<StepResult>;   // one model call (direct) or one whole run (central-brain)
  addToolResults(results): void;
}
interface StepResult { text; toolCalls; stop; usage: { inputTokens; outputTokens }; model /* as answered */; toolCallsRun? }
```

- `turn` (`{conversationId, runId, restricted}`) lets a provider that runs tools out of process route callbacks back.
- `onEffect` delivers cards and sources from tools the provider ran itself.

## Selection (`providerChain()`)

It returns **the single brain** named by `CONCIERGE_BRAIN`, if `available()`, otherwise an empty list. It never returns a chain of substitutes. Tests check that `central-brain` selected but incomplete gives an empty list, even when an Anthropic key is present.

## How each provider meets the contract

| Obligation | anthropic | central-brain |
|---|---|---|
| Stream text | Messages API stream deltas | `agent.text` events (chunks of at least 250 ms) |
| Report the answering model | `message.model` | `attempt.started` → `runtime/model` |
| Report usage | API usage | `GET /v1/runs/:id` usage |
| Tools | Returned as `toolCalls`; the orchestrator runs them through policy | Run by CENTRAL-BRAIN through signed callbacks to the same policy; returned as `toolCallsRun` with effects |
| Failure before text | `ProviderUnavailableError` | `ProviderUnavailableError` (non-retryable) |
| Failure after text | Error, and the run is marked failed | Error, and the run is marked failed |
| Cancel | Abort signal | Abort signal plus `POST /v1/runs/:id/cancel` |

## Rules for any future provider

- It must perform real inference. A mock or simulated provider is not allowed outside tests, and tests use none.
- It must report the model that actually answered, and its usage. When the cost is unknown, it is null, never 0.
- It must not be chained as a silent fallback. A fallback is allowed only when explicitly configured, authorised and verified by real inference.
- Internal-only services (OpenCode Go/Zen) are not eligible.

## Unverified

- The central-brain success path with a real key.

## Open questions

None.

## Related

18, 27, 30, API_MCP_INTEGRATION_CONTRACT.md.
