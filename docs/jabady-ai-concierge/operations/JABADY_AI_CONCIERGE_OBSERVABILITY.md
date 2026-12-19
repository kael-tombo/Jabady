# 34. Jabady AI Concierge: observability

| Field | Value |
|---|---|
| Purpose | What can be observed about the concierge, and where |
| Scope | Health endpoint, admin analytics, database records, logs. CENTRAL-BRAIN specifics are in `central-brain/OBSERVABILITY_AND_TROUBLESHOOTING.md`. |
| Version | 0.1 |
| Status | VERIFIED in code |
| Last updated | 2026-12-12 |
| Sources | `src/app/api/v1/health/route.ts`, `src/app/admin/(panel)/*`, `prisma/schema.prisma`, `src/concierge/route.ts` |

## Signals

| Signal | Source | Notes |
|---|---|---|
| Health | `GET /api/v1/health` (public) | `status` (ok or degraded; 200 or 503), database, `llm.brain`, `llm.configured`, `llm.lastSuccessfulInference` (the last real success, never a probe), `llm.centralBrain.ready`, knowledge chunk counts, the search mode really in use and what to fix (`knowledge.search`), booking provider, email configured. Never names secrets. |
| Runs | `agent_runs` | Provider, model as answered, status, steps, tokens, cost (null = unknown), first-token latency, total latency, retrieval time and top score, error |
| Tools | `tool_executions` | Every call, with class, status and duration |
| Approvals and consent | `approval_requests`, `consent_records` | Status lifecycle; exact consent wording |
| Answer quality | `messages.feedback`, `messages.unanswered` | Thumbs up or down; questions answered without evidence |
| Audit trail | `audit_logs` | Visitor, admin and system actions (consent, approvals, `llm.unavailable`, `llm.failed`, `input.flagged`, ...) |
| Admin dashboard | `/admin` | Brain and embeddings status; run counts, failures, latency, tokens, cost (with unknown-cost runs counted separately); leads; briefs; conversations; activity |
| Logs | Vercel function logs | Structured JSON on errors (`concierge route failed`, `tool execution audit failed`), with `X-Request-Id` |

## Suggested alerts (PROPOSED; none configured)

- Health returns 503 for more than 5 minutes.
- Run failure rate above 10% over an hour.
- The share of `unanswered` messages rising week over week.
- `lastSuccessfulInference` older than expected traffic allows.

## Unverified

- No external monitoring or alerting is connected.

## Open questions

1. Which monitoring service polls health (for example Vercel, Better Stack or UptimeRobot)?

## Related

26, 35, central-brain/OBSERVABILITY_AND_TROUBLESHOOTING.md.
