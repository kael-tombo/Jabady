# Jabady integration guide

How to run the concierge on CENTRAL-BRAIN locally and in production.

## Local (both on one machine)

1. **Start CENTRAL-BRAIN** (in the CENTRAL-BRAIN repository, branch `feature/jabady-concierge-brain`):
   ```
   cp .env.example .env
   # Fill in: POSTGRES_PASSWORD, CB_SECRET, CB_ADMIN_KEY, CB_CONFIG=/config/anthropic-only.example.json, ANTHROPIC_API_KEY
   docker compose up -d --build
   ```
   Use NODE_ENV=development locally: production requires https tool endpoints, and the local callback is http.
2. **Create the project and save its keys** (in Jabady):
   ```
   CENTRAL_BRAIN_URL=http://127.0.0.1:8787 CENTRAL_BRAIN_ADMIN_KEY=<CB_ADMIN_KEY> npm run concierge:brain-sync -- --create-project
   ```
3. **Set these in `.env.local`:**
   ```
   CONCIERGE_BRAIN=central-brain
   CENTRAL_BRAIN_URL=http://127.0.0.1:8787
   CENTRAL_BRAIN_API_KEY=cbp_…
   CENTRAL_BRAIN_SIGNING_SECRET=cbs_…
   CENTRAL_BRAIN_CALLBACK_BASE_URL=http://host.docker.internal:3000
   ```
   That callback value is right only for this layout: CENTRAL-BRAIN in Docker Desktop calling `npm run dev` on the host. It is a setting, not a code assumption.
4. **Register and run:** `npm run concierge:brain-sync`, then `npm run dev`. Ask the widget a question.
   - `/admin` shows the run with provider `central-brain` and model `anthropic/claude-…`.
   - In CENTRAL-BRAIN, `GET /v1/runs` shows the run.

## Local, on OpenCode Go (owner's testing only, ADR-0002 amendment 1)

1. Start OpenCode Desktop, signed in. Then, in CENTRAL-BRAIN: `npm run docker:opencode` (platform on http://127.0.0.1:8788). Run it again whenever OpenCode Desktop restarts, because its port changes. `-- --down` stops it.
2. Once: `CENTRAL_BRAIN_INTERNAL_DEV=true CENTRAL_BRAIN_URL=http://127.0.0.1:8788 CENTRAL_BRAIN_ADMIN_KEY=<CB_ADMIN_KEY from .local/docker.env> npm run concierge:brain-sync -- --create-project`
3. In `.env.local`: `CONCIERGE_BRAIN=central-brain`, `CENTRAL_BRAIN_INTERNAL_DEV=true`, the URL, the two printed keys, and `CENTRAL_BRAIN_CALLBACK_BASE_URL=http://host.docker.internal:<port of the Jabady dev server>`.
4. `npm run concierge:migrate-local`, `npm run concierge:ingest`, `npm run concierge:brain-sync`. Sync again if the dev server's port changes: the tools call back to it.

When the Go allowance is spent, the chat says it is unavailable. The reason and reopening time are in `agent_runs.error`.

## Production

1. **Host CENTRAL-BRAIN** where it has a public HTTPS URL, with TLS and a proxy in front. Use `NODE_ENV=production` and a commercial `CB_CONFIG`.
2. **Set Jabady's Vercel secrets:** the four `CENTRAL_BRAIN_*` values, with `CENTRAL_BRAIN_CALLBACK_BASE_URL=https://jabady.vercel.app`.
3. **Register:** run `npm run concierge:brain-sync` with those values. It must list a commercial strong-tier route.
4. **Switch:** set `CONCIERGE_BRAIN=central-brain` and redeploy. Confirm in `/api/v1/health` that `llm.brain` is `central-brain` and `centralBrain.ready` is `true`.
5. **Prove inference:** send one real question. Then check `lastSuccessfulInference` in health and the run in CENTRAL-BRAIN.

## Changing the prompt or tools

1. Edit `src/concierge/agent/prompt.ts` or `tools.ts`. Both paths read them.
2. Bump `BRAIN_DEFINITION_VERSION` in `src/concierge/brain/definitions.ts`.
3. Run `npm run concierge:brain-sync` **before** deploying the new Jabady build.

## Rolling back

Set `CONCIERGE_BRAIN=anthropic`, with `ANTHROPIC_API_KEY` set, and redeploy. Nothing else changes: conversations, leads and briefs live in Jabady.
