# Docker deployment of CENTRAL-BRAIN

The files live in the CENTRAL-BRAIN repository: `Dockerfile`, `docker-compose.yml`, `.env.example` and `config/`. They were changed in commit 5f1cf0c, on branch `feature/jabady-concierge-brain`.

## Image

- Multi-stage build on `node:22-alpine`. Install scripts are not run (`npm ci --ignore-scripts`), and dev dependencies are pruned.
- Runs as the unprivileged `node` user. One image covers every role: `CB_ROLE=all|api|worker`.
- The health check is `GET /ready`, which returns 200 only when Postgres answers.
- No credential is baked in. `.env*` is in `.dockerignore`. A layer scan found only the Node base image's public GPG keys.
- A clean build with `docker build --no-cache` succeeded on 2026-12-12: 345 MB.

## Compose

```
cp .env.example .env    # fill in the secrets; never commit .env
docker compose up -d --build
```

- **`postgres`:** `postgres:17-alpine`, data on the `pgdata` volume, health check `pg_isready`.
- **`platform`:** published on `127.0.0.1:${PLATFORM_PORT:-8787}` only.
  - `restart: unless-stopped`, and a 30 s stop grace period. State lives in Postgres, so a restart resumes where it stopped.
  - `./config` is mounted read-only.

### Required variables
- `POSTGRES_PASSWORD`, `CB_SECRET` and `CB_ADMIN_KEY`.
- `CB_CONFIG`. There is no default, so compose refuses to start without it.
- The key that the chosen config names, e.g. `ANTHROPIC_API_KEY` for `/config/anthropic-only.example.json`. The platform refuses to boot when it is unset.

### Defaults
- `CB_REAL_RUNTIMES_ONLY=1`: fake, V1 and ADR-gated runtimes are refused at boot.
- Set `NODE_ENV=production` in production. It also refuses internal-only runtimes and requires https tool endpoints.

## Networking (nothing hardcoded)

- **Jabady to CENTRAL-BRAIN:**
  - Jabady on Vercel needs a public HTTPS URL for CENTRAL-BRAIN, behind TLS and a proxy.
  - Compose publishes on loopback only. Exposing it is a deliberate step, with TLS terminated in front.
- **CENTRAL-BRAIN to Jabady (tool callbacks):**
  - The callback URL is `CENTRAL_BRAIN_CALLBACK_BASE_URL` in Jabady's environment, registered by `brain-sync`.
  - In production that is `https://jabady.vercel.app`.
  - The `host.docker.internal:host-gateway` mapping in compose only helps when the product runs on the same host in development. Nothing in Jabady assumes it.

## Clean-environment checks (2026-12-12, project `cb-jabady-test`, port 8790, NODE_ENV=production)

| Check | Result |
|---|---|
| `docker compose config` without `CB_CONFIG` | Refused: "required variable CB_CONFIG is missing a value" |
| Boot with the Anthropic config and no key | Platform exits: "Config references {env:ANTHROPIC_API_KEY}, which is not set." |
| Boot with a key (deliberately invalid) | `healthy`; `/ready` gave `{"ok":true}` |
| Customer project, definition registration, routes | Accepted; routes only `anthropic/*` (commercial) |
| Restart of the platform container | Healthy again; agent definitions and runs kept |
| Process user and stray credentials | `node`; no unused provider keys set |

## Operations

- **Logs:** `docker compose logs -f platform`. JSON lines with `level` and `msg`.
- **Back up:** the `pgdata` volume.
- **Admin:** `GET /admin/stats`, `/admin/providers` and `/admin/runtimes`, with `CB_ADMIN_KEY`.
