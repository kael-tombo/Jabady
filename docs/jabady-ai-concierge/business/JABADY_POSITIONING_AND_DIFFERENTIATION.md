# 03 · JABADY positioning and differentiation

| Field | Value |
| --- | --- |
| Purpose | How JABADY positions itself, against what, and which claims still need evidence |
| Scope | Market positioning, value proposition, differentiators, ICP summary, problems addressed, competition, claims register |
| Version | 0.1 |
| Status | Draft for owner review |
| Last updated | 2026-12-12 |
| Sources | `src/content/vision.ts` (`positioning`, `beliefs`), `src/config/site.ts`, `src/content/company.ts` (`challenges`, `positioningPillars`) |
| Related | [01](JABADY_COMPANY_PROFILE.md), [09](JABADY_IDEAL_CUSTOMER_PROFILES.md), [15](JABADY_OBJECTION_HANDLING.md) |

## Positioning statement (UNVERIFIED, `positioning`)

- **For:** organizations whose results depend on operations: enterprises running complex processes, and industrial
  sites where downtime, quality and visibility decide performance.
- **JABADY is:** the engineering partner that builds AI, data and automation systems that run inside those operations,
  from the data on a sensor or in an ERP to the decision a person makes with it.
- **Unlike:** consultancies that stop at the strategy deck, and platform vendors that sell one tool for every problem.
- **Because:** it starts with a fixed-scope pilot on your own data, keeps an exit at every stage, engineers the whole
  system, and turns what it solves repeatedly into products.

## Value proposition (UNVERIFIED, `site.valueProposition`, `site.narrative`)

"We design, build and run AI, data and automation systems for enterprises and industrial operations." "Every
engagement starts with a fixed-scope offer and an early exit, so you see evidence on your own data before you commit to
a build."

## Positioning pillars (UNVERIFIED)

Enterprise AI · Data Intelligence · Industrial Intelligence · Technology Engineering.

## Differentiators as published

| Differentiator | Where it shows | Label |
| --- | --- | --- |
| Fixed-scope starter offers with a stated exit point | Every offer has an `exit` clause ([05](JABADY_SERVICE_CATALOG.md)) | UNVERIFIED |
| Evidence before scale: measurable success criteria, go/no-go per stage | `beliefs`, FAQ on ROI | UNVERIFIED |
| Whole-system engineering (data → model → integration → operations) | `positioning.whatWeAre`, capabilities | UNVERIFIED |
| Designing for constraints: poor connectivity, sparse data, under-resourced languages, tight budgets | `beliefs` "Constraints are the design brief" | UNVERIFIED |
| Honest by default: real status labels, no invented clients, no promised numbers | `beliefs`, `site.ts` integrity rules, `integrity.test.ts` | VERIFIED as a practice: enforced by tests in the repository |
| Client ownership: "Clients can inspect, operate and own what we build" | `antiGoals` | UNVERIFIED |
| Combined enterprise and industrial reach | `industries`, capabilities | UNVERIFIED |

## Market problems addressed (UNVERIFIED, `challenges`)

| Problem | Response |
| --- | --- |
| Fragmented business systems | Enterprise integration and API engineering |
| Manual, inefficient workflows | Workflow orchestration and agentic automation |
| Unstructured enterprise knowledge | RAG and document intelligence |
| Limited operational visibility | Operational intelligence, IoT and observability |
| Decisions without reliable data | Data engineering, BI and decision intelligence |
| Legacy technology constraints | Legacy modernization and enterprise architecture |
| Difficulty scaling operations | Cloud architecture, DevOps and platform engineering |
| No AI governance | Evaluation, guardrails, security and AI governance |

## Competitive positioning

The site names two categories it sets itself against: strategy-only consultancies and single-platform vendors. No
named competitors, market sizing or win/loss data exist in any source: **UNKNOWN**.

## Claims requiring validation

Each claim below appears on the site. To move it to VERIFIED, the owner must confirm it and, where noted, provide
evidence.

| Claim | Needs |
| --- | --- |
| The four starter offers can be delivered as written (durations, scope) | Owner confirmation. The source carries an explicit "OWNER: confirm" note |
| "We reply to every qualified inquiry, usually within two business days" | Owner confirmation that this is staffed |
| Work in "any region", adapting to time zone, language and compliance | Owner confirmation of the compliance regimes actually supported |
| "Founder-level involvement from first call to handover" (design partner programme) | Owner confirmation. The source says "confirm the terms before publishing" |
| Data handling: NDAs, least privilege, deploy in the client's cloud | Owner confirmation of standard terms |
| Technology stacks listed per capability | Confirmation that the team has delivered with them |
| Industrial focus "a strategic focus area" | Distinguish ambition from delivered work ([07](JABADY_INDUSTRY_EXPERTISE.md)) |

## Open questions

1. Named competitors or alternatives buyers usually compare JABADY with.
2. Which differentiator matters most to buyers so far, from real conversations?
3. Owner confirmation of each claim in the table above.
