# 32. Jabady AI Concierge: deployment

| Field | Value |
|---|---|
| Purpose | How the concierge is built, released and switched on |
| Scope | Jabady on Vercel and its Postgres. CENTRAL-BRAIN hosting is in `central-brain/DOCKER_DEPLOYMENT.md`. |
| Version | 0.1 |
| Status | Pipeline VERIFIED from configuration. The concierge is not enabled in production. |
| Last updated | 2026-12-12 |
| Sources | `package.json`, `.github/workflows/ci.yml`, `prisma/migrations/*`, `docker-compose.yml` (Jabady), hosting decision 2026-12-10 |

## Pipeline

- **Hosting:** Vercel. Merges to `main` deploy to https://jabady.vercel.app (canonical, by owner decision), and each pull request gets a preview deployment.
- **CI** (`.github/workflows/ci.yml`): `npm ci`, `prisma generate`, `tsc --noEmit`, `eslint src --max-warnings 0`, `vitest run`, `next build`. `package-lock.json` must stay in sync, because CI uses `npm ci`.
- **Integration tests** (real Postgres) are **not** in CI. Run them locally: `docker compose up -d db` (pgvector on port 5433), then `npm run test:integration`.

## Database

- Postgres with pgvector (`DATABASE_URL` pooled, `DATABASE_URL_UNPOOLED` for migrations).
- Migrations: `20261211194320_init_postgres_concierge`, `20261212000000_agent_run_cost_unknown`.
- **The build does not run migrations.** Run `npm run db:migrate:deploy` against the production database before (or with) deploying a release that adds one.

## Release steps

1. Merge `feature/ai-concierge` to `main` through a pull request (CI green).
2. Apply migrations: `npm run db:migrate:deploy`.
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
- **Retention cron:** no `vercel.json` schedules `/api/v1/cron/retention` (gap; document 21).

## Open questions

1. Add `vercel.json` with a daily cron for `/api/v1/cron/retention`?
2. Run migrations automatically in the deploy pipeline?

## Related

33, 34, 35, central-brain/DOCKER_DEPLOYMENT.md, central-brain/JABADY_INTEGRATION_GUIDE.md.
