# 14 · JABADY proposal workflow

| Field | Value |
| --- | --- |
| Purpose | How a commercial proposal is prepared, approved and sent |
| Scope | From scoping call to signed agreement |
| Version | 0.1 |
| Status | Draft. **Almost entirely UNKNOWN.** Steps below are PROPOSED and not approved |
| Last updated | 2026-12-12 |
| Sources | FAQ ("Do you publish prices?"), `src/app/legal/terms/page.tsx`, `src/content/engagements.ts` (boundaries), master prompt §13 (approval policy) |
| Related | [12](JABADY_CONSULTATION_WORKFLOW.md), [13](JABADY_PROJECT_BRIEF_TEMPLATE.md), [16](JABADY_COMMERCIAL_POLICIES.md) |

## What is published (UNVERIFIED)

- Starter offers: "one price, agreed after a 30-minute scoping call and before any work starts".
- Larger engagements: "a scoped proposal with clear deliverables and boundaries".
- Terms of Use: "The scope, deliverables, fees, intellectual-property terms and responsibilities for any engagement are
  defined in a separate written agreement."

## What the concierge may and may not do (VERIFIED as policy in code and the master prompt)

- It may draft a **preliminary brief** ([13](JABADY_PROJECT_BRIEF_TEMPLATE.md)). A brief is explicitly "not a proposal
  or quotation".
- It may **not** produce a commercial proposal, quote a price or make a pricing commitment. Under the master prompt
  these need explicit human approval, and no concierge tool exists for them.

## Proposed workflow (PROPOSED: for owner decision)

| Step | Owner | Output |
| --- | --- | --- |
| 1. Inputs | Team | Scoping-call notes, the lead's qualification, any preliminary brief |
| 2. Scope | Team | Offer or engagement family, deliverables, boundaries ("not included"), client inputs, exit point |
| 3. Price | Owner | Single price (starter offer) or a priced proposal (larger work) |
| 4. Review | Owner | Approval before sending |
| 5. Send | Team | Proposal or order form |
| 6. Agreement | Both | Separate written agreement covering scope, deliverables, fees, IP and responsibilities |
| 7. Kick-off | Team | Lead status → `converted` |

## Unknown

Proposal template, who approves, validity period, payment terms, contract template, e-signature tool, IP defaults,
confidentiality agreement template.

## Open questions

1. Accept, change or replace the proposed workflow?
2. Does a proposal template exist? Where?
3. Who approves pricing and proposals?
