# Environment configuration

Secrets live in each deployment's secret store: Vercel project settings for Jabady, and `.env` on the CENTRAL-BRAIN host. Never put them in git or in an image.

## Jabady

| Variable | Required | Meaning |
|---|---|---|
| `CONCIERGE_BRAIN` | No (default `anthropic`) | `anthropic` (ADR-0001) or `central-brain` (ADR-0002). Exactly one brain; no fallback. |
| `CENTRAL_BRAIN_URL` | With central-brain | The platform's base URL, reachable from Jabady (HTTPS in production) |
| `CENTRAL_BRAIN_API_KEY` | With central-brain | The project key (`cbp_…`), shown once at project creation. Secret. |
| `CENTRAL_BRAIN_SIGNING_SECRET` | With central-brain | Verifies tool callbacks (`cbs_…`). Secret. |
| `CENTRAL_BRAIN_CALLBACK_BASE_URL` | With central-brain | Jabady's origin as CENTRAL-BRAIN reaches it, e.g. `https://jabady.vercel.app` |
| `CENTRAL_BRAIN_ADMIN_KEY` | Only for `brain-sync -- --create-project` | The platform admin key. Do not set it in the running app. |
| `ANTHROPIC_API_KEY` | With anthropic | Direct path only |

If `central-brain` is selected and any of the four values is missing:
- `providerChain()` is empty;
- visitors get the "unavailable" message;
- `/api/v1/health` reports `degraded` with `llm.brain: "central-brain"` and `centralBrain.configured: false`.

## CENTRAL-BRAIN

| Variable | Required | Meaning |
|---|---|---|
| `POSTGRES_PASSWORD` | Yes | Database password (compose) |
| `CB_SECRET` | Yes | Seals signing secrets at rest and signs tool tokens |
| `CB_ADMIN_KEY` | Yes | `/admin/*` |
| `CB_CONFIG` | Yes, no default | The routing config, e.g. `/config/anthropic-only.example.json` |
| `ANTHROPIC_API_KEY` | When the config names it | The commercial route's key |
| `CB_REAL_RUNTIMES_ONLY` | Default `1` in compose | Refuses fake, V1 and ADR-gated runtimes |
| `NODE_ENV` | `production` in production | Refuses internal-only runtimes; requires https tool endpoints |
| `CB_PUBLIC_URL` | Default `http://platform:8787` | Where runtimes reach the platform's MCP endpoint |
| `PLATFORM_PORT` | Default `8787` | Host port (loopback only) |
| `CB_POLL_MS`, `CB_WORKER_CONCURRENCY`, `CB_LEASE_MS`, `CB_TEXT_RETENTION_DAYS` | Optional | Worker tuning and text retention (default 30 days) |

## Bootstrap sequence

1. **CENTRAL-BRAIN:** fill in `.env`, then run `docker compose up -d --build` and wait for `healthy`.
2. **Create the project**, once:
   ```
   CENTRAL_BRAIN_URL=… CENTRAL_BRAIN_ADMIN_KEY=… npm run concierge:brain-sync -- --create-project
   ```
   It prints the API key and signing secret once. Store them in Jabady's secret store.
3. **Jabady:** set the four `CENTRAL_BRAIN_*` values.
4. **Register the definitions:** `npm run concierge:brain-sync`. It registers 20 tools, the agent and the workflow, then lists the routes, and exits with code 2 when there is no commercial strong-tier route.
5. **Switch the brain:** set `CONCIERGE_BRAIN=central-brain` and redeploy.
