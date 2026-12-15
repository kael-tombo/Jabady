# 10 · JABADY customer journey

| Field | Value |
| --- | --- |
| Purpose | The path from first visit to engagement and beyond, with what exists at each step |
| Scope | Awareness → evaluation → contact → scoping → engagement → expansion → operations |
| Version | 0.1 |
| Status | Draft for owner review. Steps after first contact are **PROPOSED** unless marked |
| Last updated | 2026-12-12 |
| Sources | Site routes (`src/app/*`), `src/content/*`, `src/lib/contact-schema.ts`, `src/app/api/contact/route.ts`, concierge code, FAQ |
| Related | [11](JABADY_LEAD_QUALIFICATION_FRAMEWORK.md), [12](JABADY_CONSULTATION_WORKFLOW.md), [14](JABADY_PROPOSAL_WORKFLOW.md) |

## Journey map

| # | Stage | Visitor goal | What exists today | Label |
| --- | --- | --- | --- | --- |
| 1 | Awareness | Learn what JABADY does | Home, Capabilities, Solutions, Industries, Insights (6 articles), Frontier, Vision pages; SEO metadata and `llms.txt` | VERIFIED: pages exist |
| 2 | Self-assessment | Judge readiness or a business case | ROI calculator; maturity assessment | VERIFIED: tools exist |
| 3 | Evaluation | Compare entry options | Offers page (4 starter offers, design partner programme); Engagements page; Products & Labs | VERIFIED: pages exist. Content UNVERIFIED |
| 4 | Ask questions | Get specific answers | Jabady AI Concierge: grounded answers with sources, behind a feature flag. Not yet live with a model | VERIFIED: code exists; live answers BLOCKED |
| 5 | Contact | Start a conversation | Contact form: project type, timeline, optional budget; lead stored and team notified. Newsletter signup | VERIFIED: route exists |
| 6 | Response | Hear back | "We reply to every qualified inquiry, usually within two business days" | UNVERIFIED |
| 7 | Scoping call | Agree scope and price | "Each starter offer has one price, agreed after a 30-minute scoping call and before any work starts" | UNVERIFIED |
| 8 | Starter engagement | See evidence on own data | Fixed-duration offer with early exit | UNVERIFIED |
| 9 | Go / no-go | Decide on production | "A successful pilot then moves to production implementation" | UNVERIFIED |
| 10 | Production | Run the system | Production implementation; controlled rollout | UNVERIFIED |
| 11 | Operations | Keep it healthy | Managed AI & Technology Operations | UNVERIFIED |
| 12 | Advocacy | Reference the work | Public reference only with written approval, and only if merited | UNVERIFIED |

## Concierge touchpoints (implemented in code; behaviour with a live model not yet verified)

- Answers questions from the site's own content and cites the source pages.
- Progressive lead qualification; lead stored only after recorded consent ([11](JABADY_LEAD_QUALIFICATION_FRAMEWORK.md)).
- Preliminary project brief ([13](JABADY_PROJECT_BRIEF_TEMPLATE.md)).
- Consultation booking only after explicit visitor approval (Calendly link handoff or Google Calendar, if configured).
- Human handoff.

## Between steps 6 and 7 (PROPOSED: no source describes it)

1. The team reviews the lead with its qualification and any brief ([11](JABADY_LEAD_QUALIFICATION_FRAMEWORK.md)).
2. The team replies within the published commitment and proposes a scoping-call time.
3. The scoping call follows [12](JABADY_CONSULTATION_WORKFLOW.md).

## Open questions

1. Who handles incoming leads, and with which tool (inbox, CRM)?
2. What happens after a scoping call: a written proposal, an order form, a contract? See [14](JABADY_PROPOSAL_WORKFLOW.md).
3. Is there a nurture path for leads that are not ready, beyond the newsletter?
