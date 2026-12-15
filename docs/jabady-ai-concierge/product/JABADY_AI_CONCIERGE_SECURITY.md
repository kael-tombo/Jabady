# 25. Jabady AI Concierge: security

| Field | Value |
|---|---|
| Purpose | Threats and controls for the concierge as a whole |
| Scope | Widget API, admin, model and tool boundaries, data. CENTRAL-BRAIN specifics are in `central-brain/SECURITY_AND_ACCESS_CONTROL.md`. |
| Version | 0.1 |
| Status | Describes the implementation (VERIFIED in code and tests unless marked otherwise) |
| Last updated | 2026-12-12 |
| Sources | `src/concierge/http.ts`, `route.ts`, `security.ts`, `admin-auth.ts`, `agent/policy.ts`, `src/app/api/v1/*` |

## Controls

| Threat | Control |
|---|---|
| Cross-site abuse of the API | Origin guard with a CORS allowlist (`CONCIERGE_ALLOWED_ORIGINS`; the site itself is always allowed) |
| Flooding and cost abuse | Per-IP rate limits: chat 10 per minute and 200 per day, conversations 20 per hour, approvals 10 per minute. Message cap 4000 characters; 120 messages per conversation. |
| Reading another visitor's conversation | Random bearer token per conversation; only its SHA-256 is stored; ownership checked on every call |
| Prompt injection | Untrusted text fenced; EN/FR pattern screening makes the turn read-only; the prompt treats all retrieved and tool text as data |
| Model performs an unwanted action | Consent and approval enforced server-side (document 22); approvals bound to a parameter hash |
| Tool replay or duplication | Idempotency keys (approvals, bookings, CENTRAL-BRAIN callbacks) |
| Forged CENTRAL-BRAIN tool calls | HMAC signature, 300 s window, turn-to-conversation binding |
| Admin access | Password hash (`concierge:hash-password`) and a signed session cookie (`CONCIERGE_ADMIN_SESSION_SECRET`); admin routes are excluded from the enable switch only |
| Secrets leaking | No secret reaches the browser (only `NEXT_PUBLIC_*`); health never names keys (tested) |
| Internal-only model terms | No OpenCode path; opencode.ai hosts refused for embeddings (`isInternalOnlyHost`); CENTRAL-BRAIN guards refuse internal-only runtimes for this customer project |
| Data retention | Visitor deletion endpoint; 90-day expiry on conversations. The purge job runs daily (`vercel.json` cron, needs `CRON_SECRET`). |

## Unverified

- **Rate limits are shared across Vercel instances** through the Postgres `rate_limits` table (fixed window, atomic upsert; 20 concurrent requests against a limit of 5 admit exactly 5 in the integration test). If the database is unreachable a request falls back to a per-instance counter rather than being refused or let through unlimited. Behaviour under real production load is NOT VERIFIED.
- No external penetration test.
- The privacy policy now describes the assistant, Anthropic processing, consent, deletion and retention (C12, 2026-12-12), but the owner has not approved it yet. CENTRAL-BRAIN storage is not described (production does not use it).

## Open questions

1. Move rate limiting to a shared store (for example Upstash or Vercel KV)?
2. Approve the privacy policy text (C12) before production enablement?
3. Schedule the retention job?

## Related

19, 22, 24, 33, central-brain/SECURITY_AND_ACCESS_CONTROL.md.
