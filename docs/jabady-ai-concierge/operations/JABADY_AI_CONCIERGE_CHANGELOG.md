# 37. Jabady AI Concierge: changelog

| Field | Value |
|---|---|
| Purpose | What changed in the concierge, release by release |
| Scope | Branch `feature/ai-concierge` (Jabady) and the CENTRAL-BRAIN integration branch |
| Version | 0.1 |
| Status | Current |
| Last updated | 2026-12-12 |
| Sources | `git log` on both repositories |

## Unreleased (`feature/ai-concierge`, not yet merged to `main`)

### 2026-12-19
- **One command runs everything locally:** `npm run concierge:local` (database, embedding model, tables, index, site).
- **Search by meaning works again.** The index held 219 passages of older page versions, so every vector was ignored and the search used words only, while health reported them as fine. Re-indexed: 346 of 346.
- **Health and the log now say when search falls back to words**, why, and what to run.
- **Integration tests on real pgvector:** a match with no shared word, an outdated index, and the embedding service down.

### 2026-12-12
- **Whole conversations are evaluated** by `npm run concierge:eval`: brief, handoff and refused consent, in English and French, checked against the database at each step.
- **Team notifications link to the conversation.** The link went to a lead page that does not exist.
- **Handoff queue** (`/admin/handoffs`): visitors who ask for a person are listed with the reason, summary and email. Before, the admin area only counted them. A handoff now needs an email address.
- **The brief saved is the brief shown.** Before, the model rewrote it when saving.
- **Leads recorded in the conversation notify the team**, like the form. Leads stay listed after their conversation expires.
- **Only configured actions are offered:** no booking or email when they are not set up.
- **Deleting a conversation** now says that a request already sent to the team is kept, and reports a failed deletion instead of hiding it.
- **Longer memory:** 40 messages instead of 16, plus the latest brief. "Try again" no longer stores a message twice.
- **Widget:** progress labels ("Writing your project brief"), one consent prompt per purpose, a clear offline message, answers announced to screen readers.
- **Knowledge:** the assistant can say how long conversations are kept; meeting requests in French find the contact page.
- **First scored evaluation on a real model:** 25 of 28, then 30 of 30 after fixes to the product and to the evaluation itself (document 26).
- **CENTRAL-BRAIN definitions are version 2:** run `npm run concierge:brain-sync` before using that route.
- **First real answers (US-01).** `CONCIERGE_BRAIN=claude-code` answers through the owner's signed-in Claude Code, on this machine only (ADR-0002 amendment 2).
- **Sources:** an answer that cites nothing now shows no sources. Before, it listed every page the model had been given, related or not.
- **User-story backlog** (document 38). Delivered: US-02, US-04, US-05; US-03 except a real email.
- **When the AI cannot answer**, the chat offers matching pages and sends the request to the team, with the visitor's message filled in. Feedback buttons appear only on real answers.
- **Requests sent from the chat form now notify the team** by email when it is configured. Before, they were only stored.
- **French detection** recognises sentences such as "J'ai un projet de logiciel", which were treated as off topic. The evaluation has 29 cases.
- **Local testing on OpenCode Go** through CENTRAL-BRAIN in Docker (ADR-0002 amendment 1), limited to this machine in code. Connected end to end up to the provider; a real answer is NOT VERIFIED, because the Go 5-hour allowance was spent.
- **A spent allowance fails in about 1 s, not 60 s:** when CENTRAL-BRAIN defers a run past the turn's deadline, the run is cancelled and the visitor is told "later".
- **Widget:** one conversation per first open (development created two); changing page no longer reloads the chat or cuts off an answer; text typed before the chat is ready is kept.
- **Health** no longer counts runs of the removed mock as the last successful inference.
- **`npm run concierge:migrate-local`**, and `.env.local` is now read by `concierge:ingest` and `concierge:brain-sync`. The Prisma CLI reads only `.env`, which is how the local database had missed two migrations.
- **Citations fixed:** [n] in an answer now always means the passage the model read as n. Before, each tool call restarted at 1 and the source list was renumbered by page, so a citation could link to the wrong page.
- **Long conversations fixed:** the history window never opens on an assistant message, which the Messages API rejects.
- **Provider failures are recorded with their cause.** Leftover fallback code (removed, per ADR-0001) had reduced a wrong key to "empty answer".
- **Answer evaluation** (`npm run concierge:eval`, C11/K8): programmatic checks plus a model judge, with a cost cap. Not yet run on a real model. The FR/EN dataset and retrieval evaluation are committed; two `mustNot` patterns were narrowed, because they failed honest answers such as "we never guarantee".
- **Retrieval quality:** FR/EN eval 27 of 27, up from 17 (glossary and synonyms, 194acb1; off-topic gate and injection stripping, eeaab5e).
- **Integration tests in CI** on real Postgres + pgvector (5ed7666).
- **Privacy policy:** a Jabady AI section (C12/K4), with a test; pending the owner's approval.
- **The four recorded findings fixed:**
  - Retention cron scheduled: `vercel.json`, daily 03:00 UTC; the job also prunes expired rate-limit windows.
  - Rate limits shared across instances: Postgres `rate_limits` table (migration `shared_rate_limits`), atomic upsert, per-instance fallback if the database fails; all `/api/v1`, contact and newsletter limits use it.
  - Production builds run `prisma migrate deploy` (`scripts/vercel-build.mjs`); previews skip it.
  - CENTRAL-BRAIN cost limits fail closed on unknown cost, and the example config is priced (feature/jabady-concierge-brain 5f1d0f8).
- **Documents 17–37:** AI product (17–26), CENTRAL-BRAIN integration (27–31; 29 updated), operations (32–37).
  - Recorded findings: the retention job is not scheduled; rate limits are per instance; the CENTRAL-BRAIN daily cost limit is inert without prices.
- **CENTRAL-BRAIN regression run recorded** after disk space was freed: 330 passed, 1 skipped (eb56434).
- **12 Priority 1 integration documents and ADR-0002** (efbde5d).
- **CENTRAL-BRAIN as the principal brain** on a commercial route, `CONCIERGE_BRAIN=central-brain` (99c975e): adapter, provider, signed tool callback, brain-sync, health readiness, tests.
- **CENTRAL-BRAIN** (`feature/jabady-concierge-brain`, 5f1cf0c): no default fake config in Docker; commercial example config; `/ready` health check; config tests.
- **Canonical business documents 01–16** and the company facts register (1c68ba4).
- **Real models only** (ADR-0001, 1ec0caf): mock and OpenCode Go providers removed; fail-closed turns; unknown cost stored as null; real-provider embeddings only.

### 2026-12-11
- Phase 0 audit of the concierge and CENTRAL-BRAIN; ADR-0001 proposed (43f64d0).
- Admin area: analytics, leads, briefs, activity (ea09da2).
- Jabady AI chat widget behind `NEXT_PUBLIC_CONCIERGE_ENABLED` (cf5cff6).

## Related

36, central-brain/CHANGELOG.md.
