# 15 · JABADY objection handling

| Field | Value |
| --- | --- |
| Purpose | Honest answers to common buyer objections, grounded in what JABADY publishes |
| Scope | Objections the site already answers, plus ones it implies; no persuasion tactics |
| Version | 0.1 |
| Status | Draft for owner review |
| Last updated | 2026-12-12 |
| Sources | `src/content/company.ts` (`faqs`), `src/content/offers.ts`, `src/content/vision.ts`, `src/content/labs.ts`, `src/content/proof.ts`, `src/content/engagements.ts` |
| Related | [03](JABADY_POSITIONING_AND_DIFFERENTIATION.md), [16](JABADY_COMMERCIAL_POLICIES.md) |

## Principle

Answer the objection truthfully, even when the truthful answer loses the deal. The site's own rule: "Real status
labels, no invented clients, no promised numbers." Where the honest answer is "we don't have that yet", say so, and
offer the closest real alternative.

## Objections

| # | Objection | Grounded answer | Source | Label |
| --- | --- | --- | --- | --- |
| 1 | "Can you guarantee ROI?" | No responsible engineering firm can promise ROI before understanding your context. JABADY defines measurable success criteria before building and uses them for go/no-go decisions at each stage | FAQ | UNVERIFIED |
| 2 | "How much does it cost?" | Prices are not published. Each starter offer has one price, agreed after a 30-minute scoping call and before any work starts. Larger work gets a scoped proposal. **Never state a figure** | FAQ | UNVERIFIED |
| 3 | "Who have you worked with? Show me case studies." | No client case studies or testimonials are published yet. Public references require the client's written approval. Offer: the illustrative reference designs (labelled as such) and the design partner programme | `labs.ts`, `proof.ts`, `designPartner` | UNVERIFIED |
| 4 | "You're a small/new company: what if it doesn't work?" | Every starter offer has a stated exit point (for example, stop after week 2 if the content cannot support reliable answers), and the client keeps the deliverable, such as the roadmap or the gap report | `offers[].exit` | UNVERIFIED |
| 5 | "We tried an AI pilot; it never reached production." | This is the problem the Enterprise AI Systems family addresses: evaluation suites, integration with systems of record, guardrails and controlled rollout | `engagements` | UNVERIFIED |
| 6 | "Is our data safe?" | Work happens under confidentiality agreements with least-privilege access. JABADY prefers deploying inside your own cloud or infrastructure, and designs AI with evaluation, logging and access controls from the start | FAQ | UNVERIFIED |
| 7 | "Will we be locked in?" | "Clients can inspect, operate and own what we build for them." IP ownership is agreed in the contract | `antiGoals`, `engagements` | UNVERIFIED |
| 8 | "Are you a consultancy or a software company?" | Both, deliberately. Most work today is consulting and engineering; Labs develops reusable software, each item labelled with its real status | FAQ | UNVERIFIED |
| 9 | "Do you work in our region or language?" | Yes, remotely, adapting to time zone, language and compliance requirements. English is the primary working language | FAQ | UNVERIFIED |
| 10 | "Can you do robotics, electronics or quantum for us now?" | Not as a service yet. These are research directions; JABADY welcomes research and hardware partnership inquiries. Edge AI, next-generation AI and data, and energy are partly available now | FAQ, `frontierAreas` | UNVERIFIED |
| 11 | "We just want engineers by the hour." | JABADY does not rent engineers without owning the outcome. A dedicated engineering capacity embedded in your roadmap is offered | `antiGoals`, `engagementModels` | UNVERIFIED |
| 12 | "Who pays for the AI model usage?" | Model provider costs are billed separately or paid directly by the client | `engagements` (Enterprise AI Systems) | UNVERIFIED |
| 13 | "Can you start with the whole company?" | The Knowledge Assistant Pilot deliberately starts with one collection and a pilot group; company-wide rollout follows evidence | `offers` | UNVERIFIED |

## Never say

- A price, discount, rate or range.
- A success rate, client count or number of projects.
- That JABADY has worked in a given sector, or for a named client.
- That a demonstration is a client result.
- A delivery date or start date commitment.

## Open questions

1. Objections the owner actually hears that are missing here.
2. Approval of answers 4, 6 and 7, which make operational commitments.
