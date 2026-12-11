# 36. Jabady AI Concierge: known limitations

| Field | Value |
|---|---|
| Purpose | One list of what does not work, is not verified, or is missing |
| Scope | The whole concierge. CENTRAL-BRAIN-specific items are detailed in `central-brain/KNOWN_LIMITATIONS.md`. |
| Version | 0.1 |
| Status | Current as of 2026-12-12 |
| Last updated | 2026-12-12 |
| Sources | Documents 17–35; audit `JABADY_REPOSITORY_AUDIT.md` (C1–C12); test runs of 2026-12-12 |

| # | Limitation | Evidence | Impact |
|---|---|---|---|
| K1 | No real model has answered on either brain in testing: no Anthropic key was available | Live tests skipped | The success path is unverified end to end |
| K2 | CENTRAL-BRAIN is not publicly hosted | DOCKER_DEPLOYMENT.md | Production must use `CONCIERGE_BRAIN=anthropic` for now |
| K3 | The retention job is not scheduled (no `vercel.json` cron) | Document 21 | The 90-day retention is not enforced |
| K4 | The privacy policy omits the concierge, Anthropic, CENTRAL-BRAIN storage and retention (C12) | Audit | Must be fixed before enabling in production |
| K5 | Rate limits are in memory, per Vercel instance | `src/lib/rate-limit.ts` | Limits are weaker than configured under scale-out |
| K6 | No embeddings provider: retrieval is lexical only | Health; document 23 | Weaker on paraphrase and cross-language queries |
| K7 | Retrieval evaluation fails 9 cases and the recall target (owner's uncommitted eval) | 2026-12-11 run | Some FR/EN questions miss the right source |
| K8 | No model-graded answer evaluation; `npm run concierge:eval` points to a missing script (C11) | Document 26 | Behavioural quality is unmeasured |
| K9 | Business knowledge is published site content (UNVERIFIED); prices, terms and legal details UNKNOWN | Documents 01–16 | The assistant correctly declines those topics |
| K10 | Booking, email and notification integrations never exercised with real accounts | Document 20 | Unknown production behaviour |
| K11 | CENTRAL-BRAIN route: higher latency, no retry, platform cost limit inert without prices | central-brain/KNOWN_LIMITATIONS.md, document 31 | Slower, burstier answers |
| K12 | Integration tests are not in CI | Document 32 | Governance regressions would be caught only locally |
| K13 | A separate "Python backend" option (`NEXT_PUBLIC_CONCIERGE_API_BASE`) is unaudited (C10) | Audit | Do not enable it until audited |
| K14 | OpenCode Go cannot serve visitors | ADR-0002 | By decision |

## Open questions

1. Which of K1–K8 must be closed before production enablement? Proposed: K1, K3, K4, K5.

## Related

All of 17–35; central-brain/KNOWN_LIMITATIONS.md.
