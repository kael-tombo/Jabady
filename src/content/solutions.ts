import type { Solution } from './types';

/**
 * Solution families are engineered *approaches*, delivered as client projects.
 * None of them is a packaged SaaS product. Outcomes are the categories we measure,
 * never promised figures.
 */
export const solutions: Solution[] = [
  {
    slug: 'enterprise-workflow-intelligence',
    icon: 'workflow',
    title: 'Enterprise Workflow Intelligence',
    summary: 'Turn manual, multi-system processes into orchestrated workflows with AI where judgement is needed and people where accountability is required.',
    problem:
      'Core processes such as procurement, onboarding, invoicing and claims run through email, spreadsheets and re-keying between systems. Work is slow, errors are discovered late and nobody can see where a request is stuck.',
    impact: ['Skilled staff spend time on administration', 'Cycle times are long and unpredictable', 'Errors and compliance gaps appear downstream', 'Volume growth requires more headcount'],
    approach:
      'We map the process as it really runs, simplify it, then orchestrate the remaining steps. Deterministic rules handle what is predictable. Document intelligence and AI agents handle reading and triage. Human approval queues handle decisions with risk.',
    architecture: [
      { layer: 'Intake', detail: 'Email, forms, APIs and documents normalized into structured events.' },
      { layer: 'Understanding', detail: 'Document extraction and classification with confidence scores.' },
      { layer: 'Orchestration', detail: 'Durable workflow engine with retries, SLAs and audit trail.' },
      { layer: 'Decision', detail: 'Business rules, AI recommendations and human approval queues.' },
      { layer: 'Systems of record', detail: 'Integration with ERP, CRM, finance and ticketing systems.' },
      { layer: 'Observability', detail: 'Cycle time, exception rate and throughput dashboards.' },
    ],
    components: ['Process mining or mapping baseline', 'Workflow engine', 'Document intelligence service', 'Exception & approval console', 'Integration connectors', 'Operational dashboard'],
    implementation: [
      { phase: 'Assess', detail: 'Baseline the process: volumes, cycle times, error types, systems.' },
      { phase: 'Pilot', detail: 'Automate one high-volume path end to end with measurement in place.' },
      { phase: 'Extend', detail: 'Add variants, exceptions and further integrations.' },
      { phase: 'Operate', detail: 'Monitor, tune thresholds and hand over or manage operations.' },
    ],
    outcomes: ['Process cycle time', 'Manual touches per case', 'Exception and error rate', 'Cost per transaction', 'SLA adherence'],
    engagement: 'enterprise-ai-systems',
    capabilities: ['intelligent-automation', 'enterprise-software-integration', 'enterprise-ai-engineering'],
  },
  {
    slug: 'customer-experience-intelligence',
    icon: 'message',
    title: 'Customer Experience Intelligence',
    summary: 'Conversational and analytical systems that resolve routine requests quickly and give teams full context on the rest.',
    problem:
      'Customers wait for answers that already exist in policies and systems. Support teams repeat the same responses, context is lost between channels, and leaders lack insight into why customers make contact.',
    impact: ['Slow response times and inconsistent answers', 'Support costs scale linearly with volume', 'Limited insight into contact drivers', 'Poor handoffs between channels and teams'],
    approach:
      'We build grounded assistants connected to your knowledge and systems. They answer only from approved sources and escalate with full context. Conversation analytics then show what to fix upstream.',
    architecture: [
      { layer: 'Channels', detail: 'Web chat, messaging, email and voice entry points.' },
      { layer: 'Grounding', detail: 'Retrieval over approved knowledge with permission filtering.' },
      { layer: 'Actions', detail: 'Secure tool calls into order, account or ticketing systems.' },
      { layer: 'Guardrails', detail: 'Policy checks, PII handling and confidence-based escalation.' },
      { layer: 'Handoff', detail: 'Agent desk integration with transcript and summary.' },
      { layer: 'Analytics', detail: 'Intent, resolution and sentiment reporting.' },
    ],
    components: ['Knowledge ingestion pipeline', 'Retrieval & answer service', 'Tool/action layer', 'Evaluation suite', 'Agent handoff integration', 'Conversation analytics'],
    implementation: [
      { phase: 'Assess', detail: 'Analyse historical contacts and identify answerable intents.' },
      { phase: 'Build', detail: 'Grounded assistant for a bounded set of intents, with evaluation.' },
      { phase: 'Launch', detail: 'Controlled rollout with human review of low-confidence answers.' },
      { phase: 'Improve', detail: 'Expand intents based on measured quality and failure analysis.' },
    ],
    outcomes: ['First response time', 'Resolution without escalation', 'Answer accuracy against evaluation set', 'Cost per contact', 'Customer satisfaction'],
    engagement: 'enterprise-ai-systems',
    capabilities: ['enterprise-ai-engineering', 'enterprise-software-integration'],
  },
  {
    slug: 'enterprise-data-knowledge-intelligence',
    icon: 'layers',
    title: 'Enterprise Data & Knowledge Intelligence',
    summary: 'A governed foundation that makes structured data and unstructured knowledge searchable, explainable and usable by people and AI.',
    problem:
      'Information is spread across file shares, wikis, ticketing tools and databases. Employees cannot find authoritative answers, and AI initiatives stall because the underlying data is inconsistent or inaccessible.',
    impact: ['Time lost searching and re-creating knowledge', 'Inconsistent answers and decisions', 'AI pilots blocked by data access', 'Compliance risk from uncontrolled copies'],
    approach:
      'We build a knowledge and data layer with clear ownership, access control and lineage. Enterprise search and assistants on top cite their sources, so answers can be verified.',
    architecture: [
      { layer: 'Sources', detail: 'Connectors to documents, wikis, tickets and databases.' },
      { layer: 'Processing', detail: 'Parsing, chunking, metadata enrichment and deduplication.' },
      { layer: 'Storage', detail: 'Warehouse for structured data, vector index for semantic retrieval.' },
      { layer: 'Access control', detail: 'Source permissions enforced at query time.' },
      { layer: 'Interfaces', detail: 'Search, assistant and API for downstream applications.' },
      { layer: 'Governance', detail: 'Lineage, freshness monitoring and usage audit.' },
    ],
    components: ['Source connectors', 'Ingestion & enrichment pipeline', 'Vector and keyword index', 'Permission-aware retrieval API', 'Assistant interface', 'Governance dashboard'],
    implementation: [
      { phase: 'Assess', detail: 'Inventory sources, owners, sensitivity and highest-value questions.' },
      { phase: 'Foundation', detail: 'Ingest priority sources with permissions and evaluation.' },
      { phase: 'Interfaces', detail: 'Launch search and assistant for a pilot group.' },
      { phase: 'Scale', detail: 'Add sources, teams and downstream integrations.' },
    ],
    outcomes: ['Time to find authoritative information', 'Answer faithfulness and citation rate', 'Share of knowledge sources governed', 'Adoption by target teams'],
    engagement: 'data-industrial-intelligence',
    capabilities: ['enterprise-ai-engineering', 'data-intelligence-engineering', 'ai-infrastructure-operations'],
  },
  {
    slug: 'enterprise-systems-modernization',
    icon: 'building',
    title: 'Enterprise Systems Modernization',
    summary: 'Incremental modernization of legacy platforms and integrations, without stopping the business.',
    problem:
      'Core operations depend on ageing applications and brittle point-to-point integrations. Every change is risky, knowledge sits with a few people, and new initiatives such as AI cannot connect to the data they need.',
    impact: ['Slow, expensive change', 'Operational and security risk', 'Key-person dependency', 'Data trapped in legacy systems'],
    approach:
      'We document the current landscape and define a target architecture. Then we modernize step by step: APIs around legacy systems first, followed by gradual replacement of components that limit the business most.',
    architecture: [
      { layer: 'Assessment', detail: 'Application, integration and data landscape map.' },
      { layer: 'API layer', detail: 'Stable interfaces around legacy functionality.' },
      { layer: 'Integration', detail: 'Event-driven or managed integration replacing point-to-point links.' },
      { layer: 'New services', detail: 'Modern components replacing legacy modules incrementally.' },
      { layer: 'Platform', detail: 'Cloud or hybrid hosting, CI/CD and observability.' },
      { layer: 'Security', detail: 'Identity, secrets management and audit logging.' },
    ],
    components: ['Architecture assessment', 'Target architecture & roadmap', 'API gateway / integration layer', 'Migrated services', 'CI/CD and observability'],
    implementation: [
      { phase: 'Assess', detail: 'Landscape mapping, risk analysis and prioritization.' },
      { phase: 'Stabilize', detail: 'APIs, monitoring and tests around critical legacy paths.' },
      { phase: 'Migrate', detail: 'Replace highest-constraint components one at a time.' },
      { phase: 'Retire', detail: 'Decommission legacy components once traffic has moved.' },
    ],
    outcomes: ['Lead time for change', 'Incident frequency', 'Integration failure rate', 'Infrastructure and licence cost', 'Share of data accessible via APIs'],
    engagement: 'ai-enterprise-transformation',
    capabilities: ['enterprise-software-integration', 'ai-infrastructure-operations'],
  },
  {
    slug: 'revenue-operations-intelligence',
    icon: 'chart',
    title: 'Revenue Operations Intelligence',
    summary: 'Connected lead, pipeline and customer data with automation and forecasting that sales and finance can both trust.',
    problem:
      'Leads arrive through many channels and some are lost. CRM data is incomplete, follow-up depends on individuals, and revenue forecasts are negotiated rather than calculated.',
    impact: ['Lost or slow-followed leads', 'Unreliable pipeline data', 'Forecasts disconnected from reality', 'Sales time spent on administration'],
    approach:
      'We unify capture, enrichment and routing into the CRM. We automate follow-up and hygiene tasks, then add scoring and forecasting models whose assumptions are visible to the people using them.',
    architecture: [
      { layer: 'Capture', detail: 'Forms, messaging, events and partner channels into one intake.' },
      { layer: 'Enrichment', detail: 'Deduplication, validation and firmographic enrichment.' },
      { layer: 'Routing', detail: 'Rules and scoring for assignment and prioritization.' },
      { layer: 'Engagement', detail: 'Automated sequences and task creation in the CRM.' },
      { layer: 'Analytics', detail: 'Pipeline health, conversion and velocity metrics.' },
      { layer: 'Forecasting', detail: 'Probabilistic revenue forecast with explainable drivers.' },
    ],
    components: ['Unified intake', 'CRM integration & data hygiene automations', 'Lead scoring model', 'Pipeline dashboard', 'Forecasting model'],
    implementation: [
      { phase: 'Assess', detail: 'Audit channels, CRM data quality and current forecasting process.' },
      { phase: 'Connect', detail: 'Unify capture and routing; fix data hygiene.' },
      { phase: 'Automate', detail: 'Follow-up and administrative automation.' },
      { phase: 'Predict', detail: 'Scoring and forecasting once data quality supports it.' },
    ],
    outcomes: ['Speed to first response', 'Lead-to-opportunity conversion', 'CRM data completeness', 'Forecast error', 'Sales time on selling activities'],
    engagement: 'enterprise-ai-systems',
    capabilities: ['intelligent-automation', 'data-intelligence-engineering', 'enterprise-software-integration'],
  },
  {
    slug: 'predictive-decision-intelligence',
    icon: 'gauge',
    title: 'Predictive & Decision Intelligence',
    summary: 'Forecasting, risk and maintenance models connected to the decisions they are meant to improve.',
    problem:
      'Organizations collect operational data but still decide reactively. Stock-outs, equipment failures, credit losses or demand shifts are discovered after they happen, when options are limited and expensive.',
    impact: ['Reactive operations and firefighting', 'Excess inventory or shortages', 'Unplanned downtime', 'Risk discovered too late'],
    approach:
      'We start from the decision, not the model. Which action changes if a prediction is available, and how much does lead time matter? Then we build validated models, decision thresholds and the interfaces that put predictions in front of the people who act on them.',
    architecture: [
      { layer: 'Data', detail: 'Historical operational, sensor or transaction data, quality-checked.' },
      { layer: 'Features', detail: 'Reproducible feature pipelines shared by training and serving.' },
      { layer: 'Models', detail: 'Forecasting, classification or anomaly models with backtesting.' },
      { layer: 'Decision layer', detail: 'Thresholds, cost of error and recommended actions.' },
      { layer: 'Interfaces', detail: 'Alerts, dashboards or integration into planning systems.' },
      { layer: 'Monitoring', detail: 'Drift, accuracy and outcome tracking.' },
    ],
    components: ['Data readiness assessment', 'Feature pipeline', 'Validated models', 'Decision rules & alerting', 'Monitoring and retraining'],
    implementation: [
      { phase: 'Assess', detail: 'Define the decision, data availability and the value of lead time.' },
      { phase: 'Prototype', detail: 'Backtest models on historical data against a simple baseline.' },
      { phase: 'Pilot', detail: 'Run in shadow mode next to current decisions.' },
      { phase: 'Operate', detail: 'Integrate into operations with monitoring and retraining.' },
    ],
    outcomes: ['Forecast accuracy against baseline', 'Unplanned downtime', 'Inventory levels and service level', 'Lead time of warnings', 'Decision adoption'],
    engagement: 'data-industrial-intelligence',
    capabilities: ['data-intelligence-engineering', 'applied-industrial-intelligence', 'ai-infrastructure-operations'],
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
