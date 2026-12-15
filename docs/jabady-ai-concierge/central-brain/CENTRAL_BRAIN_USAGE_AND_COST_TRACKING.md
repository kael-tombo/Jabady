# 31. CENTRAL-BRAIN usage and cost tracking

| Field | Value |
|---|---|
| Purpose | Where tokens and cost are recorded, and how unknown cost is handled |
| Scope | Jabady `agent_runs` and admin analytics; CENTRAL-BRAIN attempts, `/v1/usage` and project limits |
| Version | 1.0 |
| Status | VERIFIED from source |
| Last updated | 2026-12-12 |
| Sources | Jabady `src/concierge/config.ts` (`costUsd`), `agent/orchestrator.ts`, `src/app/admin/(panel)/page.tsx`; CENTRAL-BRAIN `apps/platform/src/api/app.ts` (`/v1/usage`), `core/engine.ts` (daily limits), `config.ts` (`prices`) |

## Two ledgers

| Ledger | Records | Unknown cost |
|---|---|---|
| Jabady `agent_runs` | Provider, model as answered, input and output tokens, `cost_usd`, latency, first token | `cost_usd = null` when the model has no price in Jabady's table (`costUsd()` returns null). Admin excludes these runs from cost totals and shows how many were excluded. |
| CENTRAL-BRAIN `attempts` | Per-attempt tokens and `cost_usd` | `cost_usd` null when the config's `prices` lacks the model. `/v1/usage` reports `attemptsWithUnknownCost`. |

On the CENTRAL-BRAIN route, Jabady takes token counts from the run view (`GET /v1/runs/:id`), and prices them with its own table, keyed by the model the platform reports.

## `/v1/usage`

`GET /v1/usage?since=<ISO>` (30 days by default), for the project key. Returns per tenant (that is, per conversation):
`{ tenant, attempts, inputTokens, outputTokens, costUsd (sum, null if none known), attemptsWithUnknownCost }`.

## Limits

- **Project `dailyAttemptLimit`:** effective.
- **Project `dailyCostLimitUsd`:** compares today's cost with the limit. Since CENTRAL-BRAIN feature/jabady-concierge-brain 5f1d0f8 an attempt that used tokens with no known cost makes the limit count as reached: new work is deferred with the reason "Daily cost limit cannot be enforced …" rather than spending past it unseen. `config/anthropic-only.example.json` now prices its three models (Anthropic list prices, Claude API reference dated 2026-11-03: Haiku 5.5 $0.10/$0.50, Sonnet 5.5 $2/$10, Opus 5.5 $4/$20 per million tokens). Haiku 5.5 costs $0.50/$2.50 above 100K-token prompts; the config holds one price per model, so recorded cost for such prompts is low.
- **Per run:** `budget.maxTokens` and `budget.maxCostUsd` are available (`maxCostUsd` also fails closed on unknown cost). Jabady sets neither today; it relies on the agent's `maxSteps` and the turn timeout.
- **Jabady side:** rate limits per IP (document 25).

## Verified

- An unknown cost is never stored as 0 in either ledger (Jabady migration `agent_run_cost_unknown`; CENTRAL-BRAIN `/v1/usage` SQL).

## Unverified

- Real token counts on the CENTRAL-BRAIN route (no successful run yet).
- Prices: none recorded, because no verified price list was supplied. Prices are not invented.

## Open questions

1. Provide verified per-model prices for the deployment config?
2. Set `dailyAttemptLimit` for the Jabady project, and at what level?

## Related

27, 30, 34, KNOWN_LIMITATIONS.md (L8).
