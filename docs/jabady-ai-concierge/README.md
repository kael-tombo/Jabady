# Jabady AI Concierge: canonical documents

Evidence labels (VERIFIED, UNVERIFIED, PROPOSED, PLANNED, UNKNOWN) are defined in [business/README.md](business/README.md). Last updated 2026-12-12.

## Business (01–16)
See [business/README.md](business/README.md).

## AI product (17–26)
| # | Document |
|---|---|
| 17 | [Product spec](product/JABADY_AI_CONCIERGE_PRODUCT_SPEC.md) |
| 18 | [Agent architecture](product/JABADY_AI_CONCIERGE_AGENT_ARCHITECTURE.md) |
| 19 | [System behaviour](product/JABADY_AI_CONCIERGE_SYSTEM_BEHAVIOR.md) |
| 20 | [Tool catalog](product/JABADY_AI_CONCIERGE_TOOL_CATALOG.md) |
| 21 | [Workflows](product/JABADY_AI_CONCIERGE_WORKFLOWS.md) |
| 22 | [Approval policies](product/JABADY_AI_CONCIERGE_APPROVAL_POLICIES.md) |
| 23 | [RAG architecture](product/JABADY_AI_CONCIERGE_RAG_ARCHITECTURE.md) |
| 24 | [Data model](product/JABADY_AI_CONCIERGE_DATA_MODEL.md) |
| 25 | [Security](product/JABADY_AI_CONCIERGE_SECURITY.md) |
| 26 | [Evaluation](product/JABADY_AI_CONCIERGE_EVALUATION.md) |
| 38 | [User stories](product/JABADY_AI_CONCIERGE_USER_STORIES.md): the backlog, with the Definition of Done |
| 39 | [Baseline, inventory, gaps and plan](product/JABADY_AI_CONCIERGE_BASELINE_AND_GAPS.md) |

## CENTRAL-BRAIN integration (27–31)
| # | Document |
|---|---|
| 27 | [Integration architecture](central-brain/CENTRAL_BRAIN_INTEGRATION_ARCHITECTURE.md) |
| 28 | [Model-provider contract](central-brain/CENTRAL_BRAIN_MODEL_PROVIDER_CONTRACT.md) |
| 29 | [MCP / API discovery](CENTRAL_BRAIN_MCP_API_DISCOVERY.md) |
| 30 | [Execution and error handling](central-brain/CENTRAL_BRAIN_EXECUTION_AND_ERROR_HANDLING.md) |
| 31 | [Usage and cost tracking](central-brain/CENTRAL_BRAIN_USAGE_AND_COST_TRACKING.md) |

Priority 1 detail documents are in [central-brain/](central-brain/): audit, architecture, OpenCode Go, Docker, environment, API/MCP contract, security, observability, integration guide, testing report, limitations, changelog.

## Operations (32–37)
| # | Document |
|---|---|
| 32 | [Deployment](operations/JABADY_AI_CONCIERGE_DEPLOYMENT.md) |
| 33 | [Environment](operations/JABADY_AI_CONCIERGE_ENVIRONMENT.md) |
| 34 | [Observability](operations/JABADY_AI_CONCIERGE_OBSERVABILITY.md) |
| 35 | [Runbook](operations/JABADY_AI_CONCIERGE_RUNBOOK.md) |
| 36 | [Known limitations](operations/JABADY_AI_CONCIERGE_KNOWN_LIMITATIONS.md) |
| 37 | [Changelog](operations/JABADY_AI_CONCIERGE_CHANGELOG.md) |

## Where to find the usual engineering documents

| Looking for | See |
|---|---|
| Vision, requirements, personas | 17, 38 |
| Baseline, feature inventory, technical debt, gap analysis, roadmap | 39 |
| Existing and target architecture, components, AI orchestration | 18, 27 |
| Stories, acceptance criteria, Definition of Done | 38 |
| API | 18 (event stream), 20 (tools), `src/app/api/v1/` (each route is documented in its file) |
| Data model, memory and retention | 24, 21 (W7) |
| RAG | 23 |
| Security | 25 |
| Test strategy and evaluation | 26 |
| Deployment, observability, changelog | 32, 34, 37 |
| Worklog | [/worklog.md](../../worklog.md) |

## Decisions and audits
[ADR-0001](adr/ADR-0001-model-provider-and-central-brain.md) · [ADR-0002](adr/ADR-0002-central-brain-as-principal-brain.md) · [Repository audit](JABADY_REPOSITORY_AUDIT.md)
