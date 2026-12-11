# 16 · JABADY commercial policies

| Field | Value |
| --- | --- |
| Purpose | Record the commercial policies that exist, and mark everything else explicitly unknown |
| Scope | Pricing, contracts, payment, guarantees, IP, confidentiality, data, approvals, cancellation |
| Version | 0.1 |
| Status | Draft. **Prices, contractual conditions and guarantees remain UNKNOWN until approved**, as the master prompt requires |
| Last updated | 2026-12-12 |
| Sources | `src/content/company.ts` (FAQ), `src/app/legal/terms/page.tsx` (updated 9 December 2026), `src/app/legal/privacy`, `src/content/engagements.ts`, `src/content/offers.ts`, `src/concierge/config.ts`, master prompt §13 |
| Related | [04](JABADY_BUSINESS_MODEL.md), [14](JABADY_PROPOSAL_WORKFLOW.md), [15](JABADY_OBJECTION_HANDLING.md) |

## Policy register

| Area | Policy | Label | Source |
| --- | --- | --- | --- |
| Price publication | Prices are not published on the site | UNVERIFIED | FAQ |
| Starter offer pricing | One price per offer, agreed after a 30-minute scoping call, before any work starts | UNVERIFIED | FAQ |
| Price values | — | **UNKNOWN** | — |
| Larger engagements | A scoped proposal with clear deliverables and boundaries | UNVERIFIED | FAQ |
| Pricing basis (fixed, T&M, retainer) | — | **UNKNOWN** | — |
| Payment terms, deposits, invoicing currency | — | **UNKNOWN** | — |
| Discounts | None published. Design partner programme: "do not add a discount here unless it is one JABADY will actually honour" | **UNKNOWN** | `offers.ts` |
| Contracts | Scope, deliverables, fees, IP terms and responsibilities are defined in a separate written agreement | UNVERIFIED | Terms of Use |
| Contract template | — | **UNKNOWN** | — |
| Guarantees | No ROI guarantee. Success criteria are defined before building | UNVERIFIED | FAQ |
| Warranties, SLAs | Managed operations: "Service levels are defined per contract". No default SLA | **UNKNOWN** (values) | `engagements` |
| Liability | Website: not liable for reliance on general content or tool estimates. Engagement liability: per agreement | UNVERIFIED (site) / **UNKNOWN** (engagements) | Terms of Use |
| IP ownership | "Agreed in the contract". Clients can inspect, operate and own what is built | UNVERIFIED (principle) / **UNKNOWN** (defaults) | `engagements`, `antiGoals` |
| Confidentiality | Work under confidentiality agreements | UNVERIFIED | FAQ |
| Data access | Least-privilege access; prefer deploying inside the client's cloud or infrastructure | UNVERIFIED | FAQ |
| Third-party costs | Model provider costs billed separately or paid directly by the client | UNVERIFIED | `engagements` |
| Early exit | Each starter offer states a stop point; the client keeps the stated deliverable | UNVERIFIED | `offers[].exit` |
| Refunds, fees on early exit | — | **UNKNOWN** | — |
| Cancellation of engagements | — | **UNKNOWN** | — |
| Public references | Only with the client's written approval, and only if the outcome merits it | UNVERIFIED | `designPartner`, `proof.ts` |
| Tool estimates | ROI calculator and maturity assessment give indicative estimates, not guarantees | UNVERIFIED | Terms of Use |

## Concierge rules derived from these policies (VERIFIED as implemented or required)

| Action | Rule | Enforcement |
| --- | --- | --- |
| State a price, discount or guarantee | Never. The answer explains the scoping-call process | System prompt (`agent/prompt.ts` l.14–16); pricing cases in the uncommitted `evals/concierge/dataset.json` |
| Commercial proposal or pricing commitment | Explicit human approval required; no concierge tool exists | Master prompt §13; tool catalog has no such tool |
| Book or cancel a consultation | Explicit visitor approval; time-limited, parameter-bound | `executionClass: 'approval'`, tested |
| Send an external email | Explicit approval | `send_email` is an approval tool |
| Store contact details for follow-up | Recorded consent required | Conditional tools, tested |
| Retention of conversations | 90 days by default (`CONCIERGE_RETENTION_DAYS`), purged by a cron job | `config.ts`, retention route |

## Open questions

1. Pricing basis and, if ever shareable, ranges.
2. Payment terms and currency.
3. Standard agreement, NDA and IP defaults.
4. Early-exit commercial terms: is a stopped pilot billed in full or in part?
5. Default SLA, if any, for managed operations.
6. **Privacy gap.** The privacy policy (`src/app/legal/privacy`) covers inquiries ("kept for as long as needed …")
   and the newsletter. It does **not** mention concierge conversations, their 90-day retention, or that messages are
   processed by a third-party model provider (Anthropic). This must be resolved before the concierge goes live.
   **Update 2026-12-12:** a Jabady AI section now covers these (C12). It needs the owner's approval.
