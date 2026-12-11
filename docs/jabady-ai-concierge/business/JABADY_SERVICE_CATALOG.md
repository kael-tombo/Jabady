# 05 · JABADY service catalog

| Field | Value |
| --- | --- |
| Purpose | Complete catalog of the services published on the site, in one consistent shape |
| Scope | The 4 starter offers, the 5 engagement families, and the 6 capability domains behind them. No service is added that the site does not publish |
| Version | 0.1 |
| Status | Draft for owner review. **Every offer is UNVERIFIED:** `offers.ts` says "Confirm each one is something JABADY will deliver as written before publishing" |
| Last updated | 2026-12-12 |
| Sources | `src/content/offers.ts`, `src/content/engagements.ts`, `src/content/capabilities.ts`, `src/lib/contact-schema.ts` |
| Related | [06](JABADY_SOLUTION_CATALOG.md), [08](JABADY_DELIVERY_METHODOLOGY.md), [16](JABADY_COMMERCIAL_POLICIES.md) |

Prices are UNKNOWN for every service ([16](JABADY_COMMERCIAL_POLICIES.md)). The relevant next step for every service
is the contact form, or the concierge's consultation request, which leads to a 30-minute scoping call (UNVERIFIED:
FAQ).

---

## A. Starter offers (the published front door)

### A1. AI Opportunity Sprint — 2 weeks

| Field | Content (UNVERIFIED unless marked) |
| --- | --- |
| Description | Find the two or three AI and automation investments worth making, sized and sequenced before spending on building |
| Target customer | Leadership teams that know AI matters but have no shortlist they trust, or a long list of vendor pitches |
| Problems solved | No prioritized, trusted shortlist; risk of funding pilots that never reach production |
| Business outcome | A prioritized roadmap: three use cases with expected value, data readiness, risk, effort and a recommended first pilot |
| Technical capabilities | Use-case scoring, systems and data review (Enterprise AI, Data & Intelligence, Intelligent Automation) |
| Methodology | Interviews with process owners and staff → systems, data and access review → scoring on value, feasibility, risk → costed first-pilot recommendation |
| Inputs required | A sponsor with authority to decide; 4–6 hours of process-owner time; read access to system documentation |
| Deliverables | Prioritized roadmap; costed first-pilot recommendation |
| Dependencies | Access to people and documentation |
| Limitations / not included | Building or deploying software; vendor selection on the client's behalf |
| Exit | "You keep the roadmap whether or not you continue with JABADY" |
| Industries | Enterprise operations, industrial & infrastructure, specialized ecosystems |
| Next step | Scoping call. Contact form project type "AI & enterprise transformation" |

### A2. Knowledge Assistant Pilot — 6 weeks

| Field | Content (UNVERIFIED) |
| --- | --- |
| Description | An assistant that answers staff questions from one document collection, cites its sources and respects who may read what |
| Target customer | Teams that lose hours searching policies, contracts, procedures or technical manuals |
| Problems solved | Knowledge locked in documents; untrusted AI answers |
| Business outcome | A working assistant on one collection used by a pilot group, with a measured answer-quality score and a go/no-go recommendation |
| Technical capabilities | RAG, permission-aware retrieval, evaluation (Enterprise AI Engineering) |
| Methodology | Connector with permission sync → retrieval, citation and refusal tuned to the content → expert-built evaluation set scored before and after each change → usage and quality dashboard |
| Inputs required | One document collection and its owner; 5–20 pilot users; a hosting choice (client cloud or JABADY's) |
| Deliverables | Assistant on one collection; evaluation set and score; dashboard; go/no-go recommendation |
| Dependencies | A collection with a clear owner; permission information |
| Limitations / not included | Company-wide rollout; collections without a clear owner |
| Exit | Stop after week 2 if the evaluation shows the content cannot support reliable answers |
| Related | Solution: Enterprise Data & Knowledge Intelligence. Demonstration: permission-aware RAG (illustrative) |
| Next step | Scoping call. Project type "Enterprise AI system" |

### A3. Document Automation Pilot — 6–8 weeks

| Field | Content (UNVERIFIED) |
| --- | --- |
| Description | One high-volume document flow (invoices, claims, applications) extracted, checked and routed into a system, with people approving exceptions |
| Target customer | Finance, operations and administration teams re-keying documents between inboxes and business systems |
| Problems solved | Manual re-keying; slow, error-prone document processing |
| Business outcome | One document flow in production for a pilot volume, with cycle time and exception rate measured against the starting point |
| Technical capabilities | Document intelligence, workflow orchestration, integration (Intelligent Automation, Enterprise Software & Integration) |
| Methodology | Extraction with per-field confidence → validation against reference data → exception approval queue with audit trail → posting into one target system |
| Inputs required | A sample of real documents; the rules the team applies today; API or import access to the target system |
| Deliverables | Production flow for pilot volume; before/after cycle time and exception rate |
| Dependencies | Target-system access |
| Limitations / not included | More than one document type; replacing the business system |
| Exit | Stop after week 3 if extraction accuracy misses the agreed threshold |
| Related | Solution: Enterprise Workflow Intelligence. Demonstration: invoice workflow orchestration (illustrative) |
| Next step | Scoping call. Project type "Enterprise AI system" |

### A4. Equipment Health Pilot — 8–10 weeks

| Field | Content (UNVERIFIED) |
| --- | --- |
| Description | Early warning of failure for one equipment class, from telemetry already collected, proven in shadow mode before it changes any maintenance plan |
| Target customer | Mining, manufacturing, energy and logistics operations where unplanned downtime is expensive |
| Problems solved | Unplanned downtime; sensor data collected but unused |
| Business outcome | A model in shadow mode on one asset class, its alerts compared with what actually happened, and a go-live decision |
| Technical capabilities | Predictive maintenance, time-series features, anomaly detection (Applied & Industrial Intelligence) |
| Methodology | Data readiness check → feature pipeline and anomaly or degradation model → thresholds set against the cost of a missed failure → shadow-mode report reviewed with maintenance |
| Inputs required | Telemetry for one asset class; work-order or failure history; a maintenance lead to review alerts |
| Deliverables | Shadow-mode model; alert comparison report; go-live decision |
| Dependencies | Sufficient history; maintenance-team participation |
| Limitations / not included | Installing new sensors; changing maintenance plans before shadow results are reviewed |
| Exit | Stop after the week 2 data readiness check if the history cannot support a model; the client keeps the gap report |
| Related | Solution: Predictive & Decision Intelligence. Demonstration: predictive maintenance pipeline (illustrative) |
| Next step | Scoping call. Project type "Data & industrial intelligence" |

### Design partner programme (UNVERIFIED; source: "confirm the terms before publishing")

A small number of design partners on any starter offer: senior engineers and founder-level involvement, in return
for candid feedback and, if the work delivers, permission to describe it publicly (only with written approval). No
discount is published, and none may be stated.

---

## B. Engagement families (larger work)

| Family | Audience | Problem | Deliverables | Boundaries | Stages | Delivery models |
| --- | --- | --- | --- | --- | --- | --- |
| **AI & Enterprise Transformation** | Executives and transformation leads | Many initiatives, unclear priorities, pilots that never reach production | Opportunity and readiness assessment; use-case portfolio; target architecture; phased roadmap with success criteria; AI governance baseline | No implementation unless separately scoped; depends on access to people, systems and data | Discovery interviews → systems and data review → opportunity scoring → roadmap workshop | Strategic assessment; architecture & technical advisory |
| **Enterprise AI Systems** | Organizations ready to put assistants, agents or intelligent workflows into production | Pilots that impress in demos but lack evaluation, integration and controls | Production AI service or workflow; evaluation suite and thresholds; integration with systems of record; guardrails and access control; runbooks | Model provider costs billed separately or paid by the client; quality targets defined against an agreed evaluation set | Use-case definition → PoC → production build → controlled rollout | PoC; MVP; production implementation |
| **Data & Industrial Intelligence** | Operations, data and engineering leaders | Operational or sensor data not yet supporting timely decisions | Data readiness assessment; pipelines and platform; dashboards and metric definitions; validated predictive or vision models; monitoring and retraining | Model performance depends on data quality, assessed first; on-site hardware coordinated with the client or partners | Data assessment → foundation build → model prototype and backtest → pilot and operationalization | Strategic assessment; PoC; production implementation |
| **Managed AI & Technology Operations** | Teams needing systems kept healthy after go-live | Drift, API changes, model updates and unnoticed cost growth | Monitoring and alerting; incident response within agreed hours; quality reviews; cost reporting; improvement backlog | Service levels per contract; covers systems JABADY built or formally onboarded | Onboarding and baseline → steady state → periodic review | Managed operations; dedicated engineering |
| **Proprietary Software & Platforms** | Organizations building a product or internal platform; partners interested in Labs products | A product idea needing sound architecture and engineering | Product and technical discovery; architecture; MVP; production platform with CI/CD and observability | IP ownership agreed in contract; go-to-market not included | Discovery → architecture → MVP → scale | MVP; production implementation; dedicated engineering |

All rows are UNVERIFIED (`engagements.ts`).

The contact form also accepts "Frontier technology or research partnership" and "Partnership inquiry". These route to
partnership leads, not client projects (`contact-schema.ts`). They are inquiry types, not services.

---

## C. Capability domains (technical depth behind every service)

| Code | Capability | Summary as published | Disciplines (abridged) |
| --- | --- | --- | --- |
| A | Enterprise AI Engineering | LLMs, retrieval, agents and evaluation engineered into production | LLMs, RAG, agents, conversational AI, voice, NLP, computer vision, evaluation and guardrails |
| B | Data & Intelligence Engineering | Data foundations, analytics and models for real decisions | Data engineering, pipelines, warehousing, BI, ML, predictive analytics, decision intelligence |
| C | Enterprise Software & Integration | Custom software, APIs and integration | Custom software, enterprise apps, APIs, ERP/CRM integration, legacy modernization, SaaS, enterprise architecture |
| D | Intelligent Automation | Orchestration and agentic automation with humans in control | BPA, workflow orchestration, agentic automation, document intelligence, process optimization |
| E | AI Infrastructure & Operations | Cloud, deployment and governance | Cloud architecture, AI infrastructure, MLOps/LLMOps, DevOps, deployment, observability, AI security and governance |
| F | Applied & Industrial Intelligence | Intelligence for physical operations | Industrial AI, predictive maintenance, computer vision, edge AI, IIoT, operational intelligence |

All rows are UNVERIFIED (`capabilities.ts`). Stacks are listed per capability on the site. Confirmation that the team
has delivered with each one is pending ([03](JABADY_POSITIONING_AND_DIFFERENTIATION.md)).

## Open questions

1. Owner confirmation of each starter offer as written: durations, inclusions, exits.
2. Design partner terms, confirmed.
3. Whether any engagement family is not yet sold in practice.
4. Prices or price ranges, if any may be shared ([16](JABADY_COMMERCIAL_POLICIES.md)).
