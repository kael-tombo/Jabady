# Changelog: CENTRAL-BRAIN integration

## 2026-12-12

### CENTRAL-BRAIN, branch `feature/jabady-concierge-brain` (from 2257973)

Commit 5f1d0f8: "Make cost limits fail closed when an attempt's cost is unknown"
- `core/engine.ts`, `core/policy.ts`: a project's daily cost limit and a run's `maxCostUsd` no longer count unknown cost as $0. An attempt with tokens and no known cost makes a set limit count as reached (work deferred with the reason, the run's next step failed, a running attempt stopped).
- `config/anthropic-only.example.json`: `prices` for Haiku 5.5, Sonnet 5.5 and Opus 5.5 (Anthropic list prices, 2026-11-03).
- `tests/cost-limits.test.ts`: new (7 tests); `tests/config-examples.test.ts`: every routed model is priced.
- Full suite: 339 passed.

Commit 5f1cf0c: "docker: no default routing config; commercial example for customer products"
- `docker-compose.yml`:
  - `CB_CONFIG` is now required; the fake-runtime default is gone.
  - `CB_REAL_RUNTIMES_ONLY` defaults to 1.
  - `ANTHROPIC_API_KEY` is passed through.
  - The health check now probes `/ready`.
- `Dockerfile`: the health check now probes `/ready`.
- `.env.example`: rewritten for the required config and the commercial route.
- `config/anthropic-only.example.json`: new.
- `tests/config-examples.test.ts`: new (5 tests).
- Unchanged: the OpenCode V2 adapter, the licence guards and all platform source.

### Jabady, branch `feature/ai-concierge`

Commit 99c975e: "Let CENTRAL-BRAIN be the concierge's brain on a commercial route (ADR-0002)"
- `CONCIERGE_BRAIN` selects `anthropic` (the default) or `central-brain`, with no fallback.
- New files:
  - `src/concierge/brain/client.ts`: the adapter.
  - `src/concierge/brain/definitions.ts`: what is registered.
  - `src/concierge/brain/effects.ts`: replay-safe tool results and cards.
  - `src/concierge/llm/central-brain.ts`: the provider.
  - `src/app/api/v1/brain/tool/route.ts`: the signed callback.
  - `scripts/concierge/brain-sync.ts` and the `npm run concierge:brain-sync` script.
- Changed files:
  - The orchestrator passes the turn reference, shows cards from tools run by the platform, and counts those tool calls.
  - Health reports `llm.brain` and CENTRAL-BRAIN readiness.
  - `.env.example`.
- Tests: `central-brain.test.ts` (12 tests) and `integration/central-brain.int.test.ts` (10 tests).

Documentation commit (this one):
- ADR-0002.
- The 12 documents in `docs/jabady-ai-concierge/central-brain/`.
