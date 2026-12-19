# 32. Jabady AI Concierge: deployment

| Field | Value |
|---|---|
| Purpose | How the concierge is built, released and switched on |
| Scope | Jabady on Vercel and its Postgres. CENTRAL-BRAIN hosting is in `central-brain/DOCKER_DEPLOYMENT.md`. |
| Version | 0.1 |
| Status | Pipeline VERIFIED from configuration. The concierge is not enabled in production. |
| Last updated | 2026-12-19 |
| Sources | `package.json`, `.github/workflows/ci.yml`, `prisma/migrations/*`, `docker-compose.yml` (Jabady), hosting decision 2026-12-10 |

## Pipeline

- **Hosting:** Vercel. Merges to `main` deploy to https://www.jabady-ai.com (the canonical address in `src/config/site.ts`), and each pull request gets a preview deployment.
- **CI** (`.github/workflows/ci.yml`): `npm ci`, `prisma generate`, `tsc --noEmit`, `eslint src --max-warnings 0`, `vitest run`, `next build`. `package-lock.json` must stay in sync, because CI uses `npm ci`.
- **Integration tests** run in CI against a real Postgres with pgvector (job `integration`). Locally: `docker compose up -d db` (port 5433), then `npm run test:integration`.

## Database

- Postgres with pgvector (`DATABASE_URL` pooled, `DATABASE_URL_UNPOOLED` for migrations).
- Migrations: `20261211194320_init_postgres_concierge`, `20261212000000_agent_run_cost_unknown`, `20261212120000_shared_rate_limits`.
- **Production builds apply migrations.** `vercel.json` sets the build command to `scripts/vercel-build.mjs`: when `VERCEL_ENV=production` it runs `prisma migrate deploy` (over `DATABASE_URL_UNPOOLED`, refusing to build if that is unset), then `npm run build`. Preview builds skip migrations, so previews must not depend on a migration that production has not applied. `buildCommand` in `vercel.json` overrides any build command set in the Vercel dashboard.

## Release steps

First go-live: follow `JABADY_AI_CONCIERGE_GO_LIVE_SETTINGS.md`, which lists the settings in order.

1. Merge to `main` through a pull request (CI green).
2. Migrations apply in the production build (above). To apply them ahead of a deploy: `npm run db:migrate:deploy`.
3. Set the environment (document 33) in Vercel: at least `DATABASE_URL*`, `CONCIERGE_ADMIN_SESSION_SECRET`, `CONCIERGE_ADMIN_USERS`, `CRON_SECRET`, and one brain (`ANTHROPIC_API_KEY`, or the four `CENTRAL_BRAIN_*` values).
4. Index knowledge: `npm run concierge:ingest`, or admin, then Knowledge sync.
5. With CENTRAL-BRAIN: `npm run concierge:brain-sync` (JABADY_INTEGRATION_GUIDE.md).
6. Enable: `NEXT_PUBLIC_CONCIERGE_ENABLED=true`, then redeploy. `NEXT_PUBLIC_*` values are compiled into the build.
7. Smoke-test: `/api/v1/health` returns 200 with `status: ok`, then one real question, then check `lastSuccessfulInference`.

## Rollback

- Set `NEXT_PUBLIC_CONCIERGE_ENABLED=false` and redeploy: the widget disappears, and data stays.
- Switch brain: set `CONCIERGE_BRAIN=anthropic`.
- Vercel "Promote to production" on the previous deployment.

## Unverified

- No production enablement has happened, so steps 2–7 have not been run against production.
- **Retention cron:** `vercel.json` schedules `/api/v1/cron/retention` daily at 03:00 UTC. The first scheduled run is NOT VERIFIED.
- **Migrating build:** verified locally (production mode against the test database: "No pending migrations", then a successful build; and the refusal without `DATABASE_URL_UNPOOLED`). Not yet run on Vercel.

## Open questions

1. None open from the 2026-12-12 findings.

## Related

33, 34, 35, central-brain/DOCKER_DEPLOYMENT.md, central-brain/JABADY_INTEGRATION_GUIDE.md.
