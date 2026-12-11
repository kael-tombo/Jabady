# CENTRAL-BRAIN audit (Priority 1, Phase 1)

- Date: 2026-12-11 and 2026-12-12
- Repository: `C:\Users\All in one\ShipStudio\central-brain-agent-platform`
- Audited commit: 2257973, on `feature/us861-run-sources` (the active integration line; `main` is older, at 86a8bb5)
- Working tree: clean. Ten other worktrees hold work in progress and were not touched.
- Changes made for Jabady: in a separate worktree, `cbp-wt-jabady`, on branch `feature/jabady-concierge-brain`

## What CENTRAL-BRAIN is

CENTRAL-BRAIN is a durable agent-run platform. It is not a chat or completion API.

### How products use it
- Products register agents by tier (fast, strong, critic), DAG workflows (agent and approval steps), and tools.
- Tools come in two kinds: `read` and `propose`. Each one is an HTTPS endpoint of the product, called with an HMAC signature.
- Products start runs with `POST /v1/runs`, which requires an `Idempotency-Key` header.
- Products watch a run with `GET /v1/runs/:id` and `GET /v1/runs/:id/events` (JSON or SSE).

### How it runs work
- **Workers** claim steps from Postgres under leases. A crash resumes from Postgres state.
- **Runtimes:**

| Runtime | Licence | Notes |
|---|---|---|
| `openai-compat` | commercial | Unless it points at an opencode.ai host, which makes it internal-only. |
| `opencode-v2` | internal-only | The local OpenCode service with its signed-in session. |
| `hermes` | internal-only | |
| `openclaw` | gated | |
| `opencode` (V1) | legacy | |
| `fake` | test-only | |

- **Licence enforcement in code:**
  - `licenceOf()` in `apps/platform/src/config.ts`.
  - `chooseRoute()` in `core/policy.ts` refuses internal-only runtimes for `customer` projects and for scheduled work.
  - `parseConfig()` refuses internal-only runtimes when NODE_ENV=production.
  - `CB_REAL_RUNTIMES_ONLY=1` refuses fake, V1 and ADR-gated runtimes.

### Other surfaces
- **MCP** (`/mcp/:token`) is for runtimes to reach platform tools during an attempt. Products do not use it.
- **Usage:** `GET /v1/usage` reports `costUsd: null` when the price is unknown. It never reports a false zero.

### What it does not have
- No per-call completion endpoint.
- No token streaming to products: text is flushed into `agent.text` audit events at most every 250 ms.
- No conversation state.
- No embeddings.

## Baseline evidence

| Check | Result |
|---|---|
| Full test suite at 2257973 (embedded Postgres) | 30 files passed: 325 tests passed, 1 skipped, in 70 s |
| Fake-runtime debt in tests | 15 test files still use the fake runtime (backlog M-84). The pass rate overstates what is proven about real execution. |
| OpenCode V2 live probe (`scripts/opencode-v2-probe.ts`) | ALL CHECKS PASSED. Service at 127.0.0.1:28894, server 2.5.1, client SDK 2.2.5. 31 opencode-go models listed. `opencode-go/glm-5.3-flash` answered "PONG" in 5.3 s, streaming events were seen, and the deny-all permission blocked shell. The 4 probe sessions were removed afterwards. |
| Platform at 127.0.0.1:8787 | Not running |
| Docker | Not running at first. Started for the Docker checks. |

## Findings

| # | Finding | Severity | Resolution |
|---|---|---|---|
| F1 | `docker-compose.yml` defaulted `CB_CONFIG` to `/config/fake.json`, against the "real execution only" rule | High | Fixed (5f1cf0c): `CB_CONFIG` is required, and `CB_REAL_RUNTIMES_ONLY` defaults to 1 |
| F2 | The container health check probed `/health` (socket only), not `/ready` (database) | Medium | Fixed (5f1cf0c) |
| F3 | No example config for a customer product on a commercial route except `production.example.json` (Anthropic and OpenAI together) | Low | Added `config/anthropic-only.example.json`, with tests |
| F4 | OpenCode Go cannot serve visitors under its terms, the platform's guards or the founder rule | Decision | ADR-0002 (A′) |
| F5 | No streaming completion endpoint, no conversation state, and latency from run polling | Architectural | Accepted for now (ADR-0002, KNOWN_LIMITATIONS.md) |
| F6 | `extra_hosts: host.docker.internal:host-gateway` in compose, for product callbacks to a host process in development | Info | Kept. It is a development mapping, not a hardcoded callback: Jabady's callback origin is configured (`CENTRAL_BRAIN_CALLBACK_BASE_URL`). |
| F7 | Only `/health` and `/ready` are unauthenticated. `/v1/*` needs the project key and `/admin/*` the admin key. The port is published on 127.0.0.1 only. | Info | No change |
| F8 | The machine's C: drive is nearly full (0.25 GB free on 2026-12-12) | Environment | Resolved: the owner freed disk space, and the full suite then passed (330 passed, 1 skipped). |
