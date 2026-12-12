# 17. Jabady AI Concierge: product specification

| Field | Value |
|---|---|
| Purpose | What the concierge is for, who uses it, and what it must and must not do |
| Scope | The website chat widget, its API, and the admin area. Not the contact form or newsletter. |
| Version | 0.1 |
| Status | Draft for owner review. Describes the implementation on `feature/ai-concierge` (commit eb56434). |
| Last updated | 2026-12-12 |
| Sources | `src/components/concierge/*`, `src/app/api/v1/*`, `src/concierge/*`, `src/app/admin/(panel)/*`, ADR-0001, ADR-0002 |

## Product in one paragraph

Jabady AI is a chat assistant on jabady.vercel.app, in French and English. It helps visitors:
- understand what JABADY does;
- explore whether AI, automation or software fits their situation;
- take a next step: a preliminary project brief, a follow-up, a consultation, or a human handoff.

It answers from JABADY's published content, cites its sources, and says so when it does not know. It never acts on the visitor's behalf without their consent or approval in the interface.

## Users

| User | Needs | Surface |
|---|---|---|
| Website visitor (prospect) | Answers, orientation, a next step, without pressure | Chat widget (`NEXT_PUBLIC_CONCIERGE_ENABLED=true`) |
| JABADY team (admin) | Leads, briefs, conversations, analytics, activity | `/admin` (password plus session cookie) |

## Capabilities (implemented, VERIFIED in code)

| Capability | Where |
|---|---|
| Grounded answers with citations, FR/EN detection | `agent/orchestrator.ts`, `agent/prompt.ts`, `i18n.ts`, `knowledge/retrieve.ts` |
| Discovery: challenge analysis, automation opportunities, recommendations | Tools `analyze_business_challenge`, `identify_automation_opportunities`, `recommend_solution` |
| Preliminary project brief (shown; saved only with consent) | `generate_project_brief`, `save_project_brief`, `agent/brief.ts` |
| Lead capture and qualification (with consent) | `create_lead`, `update_lead`, `LeadQualification` |
| Consultation availability and booking (approval required) | `check_availability`, `book_consultation`, `booking/*` |
| Email recap to the visitor's own address (approval required) | `prepare_email`, `send_email` |
| Human handoff and team notification (with consent) | `request_human_handoff`, `send_notification` |
| Feedback on answers; unanswered-question tracking | `/api/v1/messages/:id/feedback`, `Message.unanswered` |
| Visitor deletes their conversation | `DELETE /api/v1/conversations/:id` |
| Admin: analytics, leads, briefs, conversations, knowledge sync, activity | `/admin` |
| Brain selection: direct Anthropic or CENTRAL-BRAIN | `CONCIERGE_BRAIN` (ADR-0001, ADR-0002) |

## Non-negotiable rules (VERIFIED in prompt and code)

- **No invented facts:** no clients, case studies, prices, timelines or guarantees (system prompt). No client case studies are published.
- **No fake AI:** when no model is configured or a model call fails, the visitor gets an honest message and no answer is stored (orchestrator; integration tests).
- **The backend decides actions, not the model:** consent and approval are enforced in `agent/policy.ts` and `/api/v1/approvals/:id`.

## Unverified

- Whether the published content the concierge answers from is accurate. It is UNVERIFIED site content (see documents 01–16).
- Real answers on the CENTRAL-BRAIN route: NOT VERIFIED (no key).
- Answer quality on the Anthropic API route. Through Claude Code, 30 of 30 cases passed on 2026-12-12 (document 26).

## Open questions

1. Who in the JABADY team receives handoffs and notifications, and with what response time?
2. Should the concierge be enabled in production before the owner reviews documents 01–16?
3. Is the separate "Python backend" (`NEXT_PUBLIC_CONCIERGE_API_BASE`, audit C10) still planned?

## Related

18 (agent architecture), 19 (system behaviour), 20 (tool catalog), 22 (approval policies), 26 (evaluation), 36 (known limitations).
