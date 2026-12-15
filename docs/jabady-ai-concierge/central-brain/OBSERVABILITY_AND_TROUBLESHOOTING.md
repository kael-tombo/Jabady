# Observability and troubleshooting

## Where to look

| Question | Jabady | CENTRAL-BRAIN |
|---|---|---|
| Is it up? | `GET /api/v1/health`: `llm.brain`, `llm.centralBrain.{configured,ready}`, `lastSuccessfulInference` | `GET /ready` |
| What did a turn do? | `agent_runs` (provider `central-brain`, model `runtime/model`, tokens, error), `tool_executions`, `audit_logs` | `GET /v1/runs?tenant=<conversation id>`, then `/v1/runs/:id/events` |
| Which model answered? | `agent_runs.model`, taken from the platform's `attempt.started` | `attempt.started {runtime, model}` |
| Cost | `agent_runs.cost_usd` (null when the model has no price in Jabady) | `GET /v1/usage` (`costUsd` null when the price is unknown) |
| Provider health | | `GET /admin/providers` and `/admin/runtimes` (admin key) |

## Symptoms

| Symptom | Likely cause | Check |
|---|---|---|
| Visitors get "unavailable" | `CONCIERGE_BRAIN=central-brain` but a `CENTRAL_BRAIN_*` value is missing | Health: `centralBrain.configured: false` |
| Health `degraded`, `centralBrain.ready: false` | Platform down, or its database unreachable | `docker compose ps`; `curl $CENTRAL_BRAIN_URL/ready` |
| Visitors get the failure message; run error "CENTRAL-BRAIN run … failed: Model provider returned 401" | The commercial route's key is invalid or missing | CENTRAL-BRAIN `.env` `ANTHROPIC_API_KEY` |
| Run error "… 404 …" when a turn starts | Definitions not registered at `BRAIN_DEFINITION_VERSION` | `npm run concierge:brain-sync` |
| `route.refused` | No commercial route for the tier, or internal-only runtimes only | `brain-sync` lists the routes; check `CB_CONFIG` |
| Tools never act; CENTRAL-BRAIN logs show tool failures with status 401 | Signing secret mismatch | Rotate the secret and update Jabady |
| Tool status 403 | The callback names a turn of another conversation (should not happen) | `audit_logs`, `tool_executions` |
| Tools "could not be reached" | CENTRAL-BRAIN cannot reach `CENTRAL_BRAIN_CALLBACK_BASE_URL` | From the container: `wget -qO- $CALLBACK/api/v1/health` |
| Turn timed out | Slow model or worker backlog; `CONCIERGE_LLM_TIMEOUT_MS` (60 s) elapsed | The run's events; `GET /v1/execution-modes` (`waitSeconds`) |
| Platform restarts in a loop | Config names an unset key, or an internal-only runtime is in a production config | `docker compose logs platform`; the first error line names it |
| Postgres "No space left on device"; worker crashes | Host disk full (seen 2026-12-12) | Free disk; Docker's `docker_data.vhdx` |

## Logs

- **CENTRAL-BRAIN:** JSON lines on stdout (`docker compose logs -f platform`).
- **Jabady:** structured `console.error` JSON lines in Vercel function logs. Tool audits are also in `tool_executions`.
