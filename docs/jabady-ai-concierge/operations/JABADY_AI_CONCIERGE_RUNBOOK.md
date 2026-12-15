# 35. Jabady AI Concierge: runbook

| Field | Value |
|---|---|
| Purpose | What to do, step by step, for routine operations and incidents |
| Scope | Jabady concierge in production. CENTRAL-BRAIN incidents are in `central-brain/OBSERVABILITY_AND_TROUBLESHOOTING.md`. |
| Version | 0.1 |
| Status | Draft; procedures derived from the implementation, not yet exercised in production |
| Last updated | 2026-12-12 |
| Sources | Documents 32–34; `src/app/api/v1/*`; `scripts/concierge/*` |

## Routine

| Task | How |
|---|---|
| Switch the concierge off | Vercel: `NEXT_PUBLIC_CONCIERGE_ENABLED=false`, then redeploy |
| Re-index knowledge after a content change | `/admin`, then Knowledge, then Sync; or `npm run concierge:ingest` |
| Change the prompt or tools (CENTRAL-BRAIN brain) | Bump `BRAIN_DEFINITION_VERSION`, run `npm run concierge:brain-sync`, then deploy |
| Add an admin | `npm run concierge:hash-password`, add the hash to `CONCIERGE_ADMIN_USERS`, redeploy |
| Run retention now (it also runs daily at 03:00 UTC) | `curl -H "Authorization: Bearer $CRON_SECRET" https://jabady.vercel.app/api/v1/cron/retention` |
| Delete a visitor's data on request | Visitor: delete in the widget (`DELETE /api/v1/conversations/:id`). Team: delete the conversation row (cascades); the lead is kept with a null link and must be deleted separately. |
| Rotate CENTRAL-BRAIN credentials | `POST /admin/projects/:id/rotate-key` and `rotate-signing-secret` (admin key), then update Vercel and redeploy |

## Incidents

| Symptom | First checks | Action |
|---|---|---|
| Visitors see "unavailable" | `/api/v1/health`: `llm.configured` empty? | Set the selected brain's credentials; check `CONCIERGE_BRAIN` |
| Visitors see "something went wrong" (model failed) | `/admin` latest runs, then `error` | Provider key, quota or outage. On the CENTRAL-BRAIN route, check the platform (central-brain runbook). Switch brain only if the other one is configured. |
| Answers lack knowledge / many unanswered | Health `indexedChunks`; admin unanswered list | Re-sync knowledge; review content gaps |
| Health `degraded`, database `error` | Database provider status | Restore the database; the concierge fails closed meanwhile |
| Spike in traffic or cost | Admin runs; Vercel logs by IP | Lower the rate limits; switch off if abusive |
| Suspected prompt injection | `audit_logs` `input.flagged`; `tool_executions` denied | Already contained (read-only turns); review and adjust patterns if needed |
| Approval stuck | `approval_requests` status | Expired after 15 minutes; the visitor can request again |

## Unverified

- None of these procedures has been rehearsed.

## Open questions

1. Who is on call, and through which channel are incidents raised?

## Related

32, 33, 34, 36, central-brain/OBSERVABILITY_AND_TROUBLESHOOTING.md.
