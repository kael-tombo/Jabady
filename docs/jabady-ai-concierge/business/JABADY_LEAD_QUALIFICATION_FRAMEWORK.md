# 11 · JABADY lead qualification framework

| Field | Value |
| --- | --- |
| Purpose | How a lead is qualified: what is collected, how completeness is scored, and which stage it reaches |
| Scope | Concierge and contact-form leads |
| Version | 0.1 |
| Status | **Describes implemented code (VERIFIED as behaviour).** Whether the weights and thresholds match the owner's sales judgement is UNKNOWN: they were set in code, not approved |
| Last updated | 2026-12-12 |
| Sources | `src/concierge/agent/brief.ts` (`qualificationSchema`, `qualificationCompleteness`, `stageFor`), `src/concierge/agent/tools.ts`, `src/concierge/agent/policy.ts`, `prisma/schema.prisma` (`Lead`), `src/lib/contact-schema.ts` |
| Related | [09](JABADY_IDEAL_CUSTOMER_PROFILES.md), [12](JABADY_CONSULTATION_WORKFLOW.md), [13](JABADY_PROJECT_BRIEF_TEMPLATE.md) |

## What is collected

Collection is progressive, and only what the visitor volunteers is kept. Budget is optional and is never pressed for.
These are the master prompt's requirements, and the concierge prompt and schema reflect them.

| Field | Weight | Notes |
| --- | --- | --- |
| `problem` (business problem) | 3 | The most important field |
| `desiredOutcome` | 2 | |
| `organization` | 2 | |
| `industry` | 1 | |
| `currentProcess` | 1 | |
| `timeline` | 1 | Contact form options: Exploring options · Within 3 months · 3–6 months · More than 6 months |
| `role` | 1 | |
| `budgetRange` | 1 | Optional. Contact form options: Prefer not to say · Under USD 10k · USD 10k–50k · USD 50k–150k · Above USD 150k |
| `teamSize` | 0.5 | |
| `decisionMaker` | 0.5 | Boolean |

Name, business email and relevant service are captured when a lead is created (`create_lead`).

## Completeness score (VERIFIED: `qualificationCompleteness`)

`completeness` = sum of the weights of fields present ÷ total weight (13), rounded to 2 decimals. The fields still
missing are returned so the concierge can ask for the next most useful one.

## Pipeline stages (VERIFIED: `stageFor`, `Lead.status`)

| Stage | Rule |
| --- | --- |
| `new` | completeness < 0.25 |
| `discovering` | 0.25 ≤ completeness < 0.6 |
| `qualified` | completeness ≥ 0.6 |
| `review_required` | completeness ≥ 0.7 **and** a project brief exists |
| `contacted`, `converted`, `closed` | Set by the team in the admin area |

## Consent and governance (VERIFIED: code, tested in `agent.int.test.ts`)

- `create_lead` and `update_lead` are **conditional** tools. They run only when consent for `contact_follow_up` is on
  record for the conversation, and a later refusal of consent cancels an earlier grant.
- Without consent, nothing is stored and the visitor is shown a consent prompt.
- A turn flagged as a likely prompt injection may not create or update leads.
- A visitor can read only their own conversation's lead status.
- The concierge confirms a lead only after the database write succeeds.

## Lead types (`Lead.type`)

`contact` · `project` · `partnership` · `concierge`. The contact form records "Partnership inquiry" and "Frontier
technology or research partnership" as partnership leads.

## What the framework does not decide (UNKNOWN)

- Disqualification criteria (for example, a budget below a floor, or an out-of-scope request).
- Who reviews leads, and the target response time beyond "usually within two business days".
- Routing rules by service or region.

PROPOSED, for the owner to accept or change: mark a lead **poor fit** when it matches a "poor fit" item in
[09](JABADY_IDEAL_CUSTOMER_PROFILES.md), and still reply politely.

## Open questions

1. Do the weights and thresholds match how the owner judges a lead? If not, which changes?
2. Disqualification criteria.
3. Reviewer and routing.
