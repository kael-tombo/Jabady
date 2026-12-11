# Changelog: CENTRAL-BRAIN integration

## 2026-12-12

### CENTRAL-BRAIN, branch `feature/jabady-concierge-brain` (from 2257973)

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
