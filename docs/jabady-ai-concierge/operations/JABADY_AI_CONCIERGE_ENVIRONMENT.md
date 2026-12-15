# 33. Jabady AI Concierge: environment

| Field | Value |
|---|---|
| Purpose | Every environment variable the concierge reads, grouped, with defaults |
| Scope | Jabady (`.env.example`, `src/concierge/config.ts`). CENTRAL-BRAIN's variables are in `central-brain/ENVIRONMENT_CONFIGURATION.md`. |
| Version | 0.1 |
| Status | VERIFIED against `.env.example` and `config.ts` (2026-12-12) |
| Last updated | 2026-12-12 |
| Sources | `.env.example`, `src/concierge/config.ts`, `src/concierge/booking/*`, `src/lib/email*` |

Secrets go in Vercel project settings, or in `.env.local` locally (git-ignored). Only `NEXT_PUBLIC_*` values reach the browser.

## Core

| Variable | Default | Notes |
|---|---|---|
| `DATABASE_URL`, `DATABASE_URL_UNPOOLED` | | Postgres with pgvector. `DATABASE_URL_UNPOOLED` is required at build time in production: the build applies migrations with it |
| `NEXT_PUBLIC_CONCIERGE_ENABLED` | unset (off) | `true` shows the widget; build-time |
| `NEXT_PUBLIC_SITE_URL` | unset → jabady.vercel.app | Kept unset by decision |

## Brain (ADR-0001, ADR-0002)

| Variable | Default | Notes |
|---|---|---|
| `CONCIERGE_BRAIN` | `anthropic` | Or `central-brain`, or `claude-code` (`.env.local` only: ADR-0002 amendment 2). One brain, no fallback. |
| `CONCIERGE_CLAUDE_CODE_MODEL`, `CONCIERGE_CLAUDE_CODE_BIN` | the Anthropic model; `claude` | Only for `claude-code`. Refused in production builds and on Vercel. |
| `ANTHROPIC_API_KEY` | | Direct path. **Secret.** |
| `CONCIERGE_ANTHROPIC_MODEL` | `claude-opus-5-5` | Direct path |
| `CONCIERGE_ANTHROPIC_EFFORT` | `low` | low, medium, high, xhigh or max |
| `CONCIERGE_ANTHROPIC_REFUSAL_FALLBACK` | on | `off` disables it |
| `CENTRAL_BRAIN_URL`, `CENTRAL_BRAIN_API_KEY` (**secret**), `CENTRAL_BRAIN_SIGNING_SECRET` (**secret**), `CENTRAL_BRAIN_CALLBACK_BASE_URL` | | All four are required for `central-brain` |
| `CENTRAL_BRAIN_INTERNAL_DEV` | | `true` only in `.env.local`, for the owner's testing on OpenCode Go (ADR-0002 amendment 1). Refused in production builds, on Vercel and with a remote CENTRAL-BRAIN. |
| `CONCIERGE_MAX_OUTPUT_TOKENS` / `_MAX_STEPS` / `_MAX_TOOL_CALLS` / `_LLM_TIMEOUT_MS` / `_HISTORY_WINDOW` | 4096 / 6 / 8 / 60000 / 40 | Turn limits |

## Knowledge

| Variable | Default | Notes |
|---|---|---|
| `CONCIERGE_EMBEDDINGS_PROVIDER` | `none` | `openai-compatible` enables vectors |
| `CONCIERGE_EMBEDDINGS_BASE_URL`, `_MODEL`, `_API_KEY` (**secret**) | | All required; no default model; opencode.ai refused |
| `CONCIERGE_RETRIEVAL_TOP_K` / `_MIN_SCORE` | 6 / 0.15 | |

## Booking and email

| Variable | Notes |
|---|---|
| `CONCIERGE_BOOKING_PROVIDER` | `calendly` or `google`. Inferred from the variables below when unset; `none` otherwise. |
| `NEXT_PUBLIC_CALENDLY_URL`, `CALENDLY_API_TOKEN` (**secret**), `CALENDLY_EVENT_TYPE_URI` | Calendly link or API |
| `GOOGLE_CALENDAR_ID`, `GOOGLE_SERVICE_ACCOUNT_JSON` (**secret**), `GOOGLE_IMPERSONATE_SUBJECT` | Google Calendar |
| `CONCIERGE_BOOKING_TIMEZONE` / `_HOURS` / `_DAYS` / `_SLOT_MINUTES` / `_HORIZON_DAYS` | UTC / 09:00-17:00 / weekdays / 30 / horizon |
| `RESEND_API_KEY` (**secret**), `EMAIL_FROM`, `CONTACT_EMAIL_TO` | Email sending and team notifications. `EMAIL_FROM` must use a domain verified in Resend; a Gmail address is refused (403). For testing, `onboarding@resend.dev` works but reaches only the Resend account owner, and the recipient must be in lowercase. |

## Security and operations

| Variable | Default | Notes |
|---|---|---|
| `CONCIERGE_ALLOWED_ORIGINS` | the site only | Comma-separated extra origins |
| `CONCIERGE_APPROVAL_TTL_MINUTES` | 15 | |
| `CONCIERGE_RETENTION_DAYS` | 90 | Applied only when the retention job runs |
| `CONCIERGE_MAX_MESSAGE_CHARS` / `_CHAT_RATE_PER_MINUTE` / `_CHAT_RATE_PER_DAY` / `_CONVERSATION_RATE_PER_HOUR` / `_MAX_MESSAGES_PER_CONVERSATION` | 4000 / 10 / 200 / 20 / 120 | Rate limits are shared across instances (Postgres `rate_limits`) |
| `CRON_SECRET` (**secret**) | | Bearer token for `/api/v1/cron/retention`. Vercel Cron sends it automatically when set; at least 16 random characters. Without it the scheduled job gets 401 |
| `CONCIERGE_ADMIN_SESSION_SECRET` (**secret**), `CONCIERGE_ADMIN_USERS` | | Admin sign-in (scrypt hashes from `npm run concierge:hash-password`) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` (**secret**) | | Bot protection (site forms) |

## Unverified

- `GOOGLE_*`, and `CALENDLY_*` values have never been exercised with real accounts. `RESEND_*` was, by hand, on 2026-12-12.

## Open questions

1. Which booking provider will production use?

## Related

32, 35, central-brain/ENVIRONMENT_CONFIGURATION.md.
