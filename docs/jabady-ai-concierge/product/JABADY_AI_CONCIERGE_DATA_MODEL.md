# 24. Jabady AI Concierge: data model

| Field | Value |
|---|---|
| Purpose | The tables the concierge writes, and what each holds |
| Scope | Concierge models in `prisma/schema.prisma` (Postgres and pgvector) |
| Version | 0.1 |
| Status | Describes the implementation (VERIFIED; migrations `20261211194320_init_postgres_concierge` and `20261212000000_agent_run_cost_unknown`) |
| Last updated | 2026-12-12 |
| Sources | `prisma/schema.prisma`, `prisma/migrations/*` |

## Tables

| Table | Holds | Personal data | Deleted with conversation |
|---|---|---|---|
| `conversations` | Visitor token **hash** (never the token), locale, status (active, closed, handed_off), page, summary, message count, `expires_at` | Indirect | (root) |
| `messages` | Role, content, cited sources, cards, feedback (−1/1), `unanswered` flag | Yes (free text) | Yes |
| `Lead` | Contact and interest (existing site model, also used by the contact form) | Yes | No: the lead stays and its `conversationId` is set to null |
| `lead_qualifications` | Completeness 0..1, known fields, missing fields | Possibly | Via lead |
| `knowledge_documents` | Source key, collection, title, URL, language, content-hash version, approval, verification, access class | No | No |
| `knowledge_chunks` | Heading, text, optional unsized `vector`, embedding key | No | No |
| `agent_runs` | Backend, provider, model (as answered), status, steps, tokens, `cost_usd` (**null when unknown**, never 0), first-token and total latency, retrieval time and score, error | No | Yes |
| `tool_executions` | Tool, class, input, output, status, error, duration | Possibly (tool inputs) | Yes |
| `approval_requests` | Tool, params, `params_hash`, summary, status, result, expiry, decision time | Possibly | Yes |
| `consent_records` | Purpose, granted, text version, exact text shown, locale | No | Yes |
| `project_briefs` | Title, structured data, markdown, status (preliminary, saved, reviewed) | Possibly | Yes |
| `bookings` | Provider, external id, times, status, link, unique idempotency key | Yes | Yes |
| `audit_logs` | Actor (`visitor:<id>`, `admin:<email>`, `system`), action, target, metadata | Admin email | No |
| `idempotency_keys` | Key, scope, stored response. Also holds CENTRAL-BRAIN tool results (`brain-tool:*`, scope `brain-run:<run id>`). | Possibly | No; pruned after 7 days by the retention job |
| `rate_limits` | Limiter key (`concierge:<name>:<ip>`, `contact:<ip>`, …), count, window end (migration `shared_rate_limits`) | IP address in the key | No; expired windows deleted by the retention job |

## Integrity rules (VERIFIED)

- Conversation children cascade on delete. Runs referenced by tool executions are set to null.
- Approvals bind to `params_hash`. Bookings are unique per idempotency key.
- An unknown cost is stored as null (migration `agent_run_cost_unknown`).

## Data held outside Jabady

When `CONCIERGE_BRAIN=central-brain`, CENTRAL-BRAIN's Postgres also stores each turn's input (history, passages, visitor message) and the `agent.text` events, kept for 30 days by default.

## Unverified

- Retention in practice: the purge job is scheduled daily (W7), but its first production run has not been observed.

## Open questions

1. Should `audit_logs` and `idempotency_keys` that reference a deleted conversation also be purged?

## Related

21, 25, 33, SECURITY_AND_ACCESS_CONTROL.md.
