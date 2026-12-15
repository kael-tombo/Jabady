# 08 · JABADY delivery methodology

| Field | Value |
| --- | --- |
| Purpose | How JABADY delivers work, stage by stage |
| Scope | Discovery, requirements, technical assessment, architecture, proof of concept, implementation, integration, testing, deployment, monitoring, continuous improvement |
| Version | 0.1 |
| Status | Draft for owner review |
| Last updated | 2026-12-12 |
| Sources | `src/content/company.ts` (`methodology`), `src/content/engagements.ts`, `src/content/solutions.ts` (`implementation`), `src/content/offers.ts`, `src/content/vision.ts` (`beliefs`) |
| Related | [05](JABADY_SERVICE_CATALOG.md), [12](JABADY_CONSULTATION_WORKFLOW.md), [14](JABADY_PROPOSAL_WORKFLOW.md) |

## Published five-step method (UNVERIFIED, `methodology`)

| Step | Name | As published |
| --- | --- | --- |
| 01 | Discover | Understand business objectives, processes, systems, constraints and opportunities |
| 02 | Architect | Design the target architecture, integration strategy, security model and implementation roadmap |
| 03 | Engineer | Build, integrate, test and validate the solution against agreed acceptance criteria |
| 04 | Deploy | Move the solution into its operational environment with proper controls and documentation |
| 05 | Optimize | Monitor performance, evaluate outcomes and improve continuously |

## Principles that govern every stage (UNVERIFIED, `beliefs`, FAQ)

- **Evidence before scale.** Every engagement has a point where it can stop. Measurable success criteria are set
  before building and drive go/no-go decisions at each stage.
- **Operations before demos.** A system counts when it runs in production with real access rules, data and users.
- **Shadow mode before impact** (predictive work). Models run next to current decisions before they change any plan.
- **Humans approve risky decisions.** Approval queues sit wherever a judgement carries risk.
- **Client ownership.** Clients can inspect, operate and own what is built.

## The eleven stages requested, mapped to published content

| Stage | Method step | What the sources say | Label |
| --- | --- | --- | --- |
| Discovery | 01 Discover | Interviews with process owners and the people doing the work (Sprint); "Use-case definition" (Enterprise AI Systems) | UNVERIFIED |
| Requirements | 01 Discover | Success criteria and acceptance criteria agreed before building; quality targets defined against an agreed evaluation set | UNVERIFIED |
| Technical assessment | 01 Discover | Systems and data review; data readiness assessment (Data & Industrial; Equipment Health week 2) | UNVERIFIED |
| Architecture | 02 Architect | Target architecture, integration strategy, security model; architecture decision records (capability C deliverable) | UNVERIFIED |
| Proof of concept | 03 Engineer | "A time-boxed test of feasibility on your data, with explicit success criteria"; starter pilots include early exits | UNVERIFIED |
| Implementation | 03 Engineer | MVP → production implementation with integration, security, testing and documentation | UNVERIFIED |
| Integration | 03 Engineer | Integration with systems of record (ERP, CRM, finance, ticketing) | UNVERIFIED |
| Testing | 03 Engineer | Evaluation suites and regression tests for AI; automated tests and CI/CD for software; backtests for models | UNVERIFIED |
| Deployment | 04 Deploy | Controlled rollout; rollout strategies with rollback and shadow testing | UNVERIFIED |
| Monitoring | 05 Optimize | Quality, cost and latency observability; drift monitoring; incident response (Managed Operations) | UNVERIFIED |
| Continuous improvement | 05 Optimize | Improvement backlog; periodic review; expand based on measured quality and failure analysis | UNVERIFIED |

## Stage gates in the starter offers (UNVERIFIED)

| Offer | Early exit point |
| --- | --- |
| AI Opportunity Sprint | End of sprint; the client keeps the roadmap |
| Knowledge Assistant Pilot | After week 2, if evaluation shows the content cannot support reliable answers |
| Document Automation Pilot | After week 3, if extraction accuracy misses the agreed threshold |
| Equipment Health Pilot | After the week 2 data readiness check; the client keeps the gap report |

After a successful pilot, work "moves to production implementation" (FAQ).

## Not covered by any source (UNKNOWN)

Team composition per engagement, project governance cadence (status meetings, steering), tooling for project
management, acceptance and sign-off procedure, warranty or hypercare period after go-live, and documentation
standards.

## Open questions

1. Standard governance cadence and reporting for an engagement.
2. Acceptance and sign-off procedure.
3. Is there a hypercare or warranty period after deployment?
