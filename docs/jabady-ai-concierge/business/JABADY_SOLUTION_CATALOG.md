# 06 · JABADY solution catalog

| Field | Value |
| --- | --- |
| Purpose | What JABADY has in the way of solutions and products, separated by real status |
| Scope | Services, existing products, internal prototypes, research initiatives, planned solutions |
| Version | 0.1 |
| Status | Draft for owner review. **Product list incomplete:** the source says other products exist but were not supplied |
| Last updated | 2026-12-12 |
| Sources | `src/content/solutions.ts`, `src/content/labs.ts`, `src/content/frontier.ts`, `src/content/vision.ts` |
| Related | [05](JABADY_SERVICE_CATALOG.md), [02](JABADY_VISION_2027_2031.md) |

## 1. Available services: solution families (UNVERIFIED)

The source says: "Solution families are engineered *approaches*, delivered as client projects. None of them is a
packaged SaaS product. Outcomes are the categories we measure, never promised figures."

| Solution family | Problem | Approach (abridged) | Outcome categories measured (no figures) | Engagement | Starter offer |
| --- | --- | --- | --- | --- | --- |
| Enterprise Workflow Intelligence | Processes run through email, spreadsheets and re-keying | Map, simplify, orchestrate; rules for the predictable, AI for reading and triage, people for risky decisions | Cycle time, manual touches per case, exception rate, cost per transaction, SLA adherence | Enterprise AI Systems | Document Automation Pilot |
| Customer Experience Intelligence | Answers exist but customers wait; context lost between channels | Grounded assistants answering only from approved sources, escalating with context; conversation analytics | First response time, resolution without escalation, answer accuracy, cost per contact, satisfaction | Enterprise AI Systems | — |
| Enterprise Data & Knowledge Intelligence | Information scattered; AI blocked by data access | Governed knowledge and data layer with ownership, access control and lineage; cited search and assistants | Time to find information, faithfulness and citation rate, share of sources governed, adoption | Data & Industrial Intelligence | Knowledge Assistant Pilot |
| Enterprise Systems Modernization | Ageing applications, brittle integrations | APIs around legacy first, then incremental replacement | Lead time for change, incident frequency, integration failure rate, cost, data accessible via APIs | AI & Enterprise Transformation | — |
| Revenue Operations Intelligence | Lost leads, incomplete CRM, negotiated forecasts | Unified capture and routing, hygiene automation, then explainable scoring and forecasting | Speed to first response, conversion, CRM completeness, forecast error, selling time | Enterprise AI Systems | — |
| Predictive & Decision Intelligence | Data collected, decisions still reactive | Start from the decision; validated models, thresholds, interfaces; shadow mode first | Forecast accuracy vs baseline, unplanned downtime, inventory and service level, warning lead time, adoption | Data & Industrial Intelligence | Equipment Health Pilot |

## 2. Existing products

| Product | Category | Status | Evidence |
| --- | --- | --- | --- |
| Automation ROI Calculator (`/tools/roi-calculator`) | Free tool | Available | VERIFIED: runs on the site |
| Digital & AI Maturity Assessment (`/tools/maturity-assessment`) | Free tool | Available | VERIFIED: runs on the site |
| Jabady AI Concierge | Website assistant | Active development, behind `NEXT_PUBLIC_CONCIERGE_ENABLED` | VERIFIED: code in this repository; not yet live with a real model |
| Other JABADY products | — | — | **UNKNOWN.** The owner has said others exist; names and statuses not supplied (`labs.ts`) |

## 3. Internal prototypes

None is recorded in any source. **UNKNOWN** whether any exist. The four engineering demonstrations are reference
designs, not builds; each is labelled "Illustrative scenario" and must be described that way:

| Demonstration | Domain | Kind |
| --- | --- | --- |
| Permission-aware enterprise knowledge assistant | Enterprise AI | Illustrative scenario |
| Document-to-ERP workflow with human approval | Intelligent Automation | Illustrative scenario |
| Predictive maintenance for rotating equipment | Industrial Intelligence | Illustrative scenario |
| Robot fleet connected to enterprise systems | Robotics · Frontier | Illustrative scenario. The site says "a design, not a build" |

## 4. Research initiatives (UNVERIFIED; "explicitly NOT products", `researchAreas`)

Evaluation of enterprise AI systems · Industrial signals at the edge · Language technology for under-resourced
languages · Decision intelligence patterns · Robot fleets and enterprise systems · Post-quantum migration.

Frontier areas labelled **Exploring** (robotics, embedded electronics, quantum) are research directions and are not
offered as services.

## 5. Planned solutions (PLANNED, Horizon 2, `horizons`)

| Planned product | Grows from | Gate |
| --- | --- | --- |
| Knowledge assistant platform | Knowledge Assistant Pilot | Paying customers who did not arrive through services |
| Document automation engine | Document Automation Pilot | Same |
| Equipment health service | Equipment Health Pilot | Same |

No dates. Horizon 2 is "Years 2–5" from an unpublished year 0 ([02](JABADY_VISION_2027_2031.md)).

## Rule for the concierge

When asked "do you have a product for X?", answer from section 2 only. Present solution families as client projects,
demonstrations as illustrative designs, and sections 4–5 as research or plans.

## Open questions

1. Names, descriptions and true statuses of the other JABADY products.
2. Whether any internal prototype exists that may be mentioned.
