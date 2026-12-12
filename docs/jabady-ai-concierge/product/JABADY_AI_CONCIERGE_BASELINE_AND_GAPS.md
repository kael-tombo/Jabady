# 39. Jabady AI Concierge: baseline, feature inventory and gaps

| Field | Value |
|---|---|
| Purpose | What exists, how well it is proven, what is missing, and in what order to close it |
| Scope | The whole concierge on `feature/ai-concierge`, after the work of 2026-12-12 |
| Version | 1.0 |
| Status | Current. The plan and priorities are PROPOSED. |
| Last updated | 2026-12-12 |
| Sources | Code review, test runs, three scored evaluations and live walkthroughs of 2026-12-12 |

Covers the project baseline, feature inventory, technical debt, gap analysis and roadmap. The architecture is in documents 18 and 27.

**States:** VERIFIED (seen working with a real model or real dependency) · TESTED (automated tests only) · PARTIAL · MISSING. "Real model" means `claude-opus-5-5` through Claude Code on the owner's machine. **The Anthropic API route that visitors will use has never answered** (K1).

## Inventory by epic

| Epic | State | What exists | Gap |
|---|---|---|---|
| 01 Conversation | VERIFIED | Streaming, FR/EN, history (40 messages), resume, stop, retry, honest failure with a way forward | Anything older than 40 messages is forgotten |
| 02 Orchestration | PARTIAL | One bounded tool loop (VERIFIED). CENTRAL-BRAIN answers on the owner's machine, with tools (VERIFIED on 2 questions, 2026-12-12) | CENTRAL-BRAIN is not hosted, and took 20 to 29 s to first words. No specialised agents: no story needs them yet. |
| 03 Memory and personalisation | PARTIAL | Memory within a conversation; visitor can delete it; 90-day expiry | Nothing across conversations, by design. Would need a consent story first. |
| 04 Knowledge | VERIFIED | 218 passages from the site, citations, FR→EN glossary; recall@6 100% on 30 questions | Lexical only (US-11). No document upload or OCR. |
| 05 Tools and actions | VERIFIED for briefs, leads and handoff; TESTED for booking and email | 20 tools, consent, approval, audit; only configured tools are offered | Booking and email never run against real accounts |
| 06 Multimodal | MISSING | Text only | No story yet. Proposed only if visitors ask for it. |
| 07 Experience | VERIFIED | Widget, starters, progress labels, cards, offline message, screen-reader announcements | No test with real visitors or a real screen reader |
| 08 Security and privacy | TESTED | Document 25 | No external review; the owner has not approved the privacy text |
| 09 Reliability and observability | PARTIAL | Runs, tools, cost, latency, health, admin area | No alerting; no load test |
| 10 Evaluation | VERIFIED | 30 scored questions and 6 whole journeys (document 26), retrieval gate in CI | Not run in CI; nobody has checked the judge by hand |

## Defects found and fixed on 2026-12-12

| Defect | Effect on people | Story |
|---|---|---|
| Handoffs appeared nowhere in the admin area, only as a count | A visitor who asked for a person was lost | US-08 |
| A handoff could be made with no contact details | The team could not reply | US-08 |
| Saving a brief saved a version the model rewrote, not the one shown | The visitor agreed to one text, the team received another | US-07 |
| A lead recorded by the assistant notified nobody | The team did not know | US-03 |
| Booking and email were offered without being set up | A promise that could not be kept | US-12 |
| Only 16 messages reached the model, although a comment said older ones were summarised | It forgot how the conversation began | US-13 |
| Leads left the admin list when their conversation expired or was deleted | Lost requests | US-03 |
| The delete button promised to remove all data, but a request already sent to the team stayed; a failed deletion looked successful | A false privacy promise | US-16 |

## Technical debt

| # | Debt | Why it matters |
|---|---|---|
| T1 | Tool definitions must be registered again in each CENTRAL-BRAIN after a version change. Version 2 is registered on the owner's machine only. | Any other platform fails (404) until `npm run concierge:brain-sync` is run |
| T2 | CENTRAL-BRAIN gets the full tool list at registration, not only the configured tools | The policy still refuses; the assistant may offer an action that then fails |
| T3 | The evaluation, journeys included, is run by hand: it needs a model | A regression is caught only when someone runs it |
| T4 | Two briefs of one conversation are two rows | The team sees the old and the corrected version, newest first |
| T5 | The `NEXT_PUBLIC_CONCIERGE_API_BASE` backend is unaudited (K13) | Do not enable it |

## Plan (PROPOSED)

| Step | Outcome | Needs |
|---|---|---|
| 1. Prove the production route (US-10) | The evaluation passes on the Anthropic API | `ANTHROPIC_API_KEY` |
| 2. Real email (US-03) | Sent from a JABADY domain (works with a test sender since 2026-12-12) | A domain verified in Resend |
| 3. Launch checks | Privacy text approved, admin sign-in and `CRON_SECRET` set, widget enabled | Owner |
| 4. Automated journeys (US-14) | Done 2026-12-12 | |
| 5. Semantic search (US-11) | Understands words the site does not use | A small multilingual model run locally (owner chose local + pgvector); production needs a host for it |
| 6. Later epics | Multimodal, memory across visits, specialised agents | A visitor need, then a story |

## Related

17, 18, 26, 36, 38; worklog in [`/worklog.md`](../../../worklog.md).
