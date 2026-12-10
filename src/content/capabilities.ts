import type { CapabilityDomain } from './types';

export const capabilities: CapabilityDomain[] = [
  {
    slug: 'enterprise-ai-engineering',
    code: 'A',
    icon: 'brain',
    pillar: 'intelligence',
    title: 'Enterprise AI Engineering',
    summary: 'Language models, retrieval, agents and evaluation, engineered into production systems.',
    description:
      'We build AI systems that work inside real enterprise constraints: access control, auditability, latency, cost and the need for answers that can be checked. The model is one component. Most of the engineering goes into retrieval, orchestration, evaluation and guardrails.',
    disciplines: [
      { name: 'Large Language Models', detail: 'Model selection, prompting strategy, fine-tuning where justified, and cost and latency engineering.' },
      { name: 'Retrieval-Augmented Generation', detail: 'Hybrid search, reranking, permission-aware retrieval and enforced citations over your own knowledge.' },
      { name: 'AI Agents & Agentic Workflows', detail: 'Tool-using agents with bounded autonomy, human approval steps and full action logging.' },
      { name: 'Conversational AI', detail: 'Multi-turn assistants for customers and employees, with clean escalation to people.' },
      { name: 'Voice Intelligence', detail: 'Speech-to-text, text-to-speech and call analytics pipelines.' },
      { name: 'Natural Language Processing', detail: 'Classification, extraction, summarization and semantic search over unstructured text.' },
      { name: 'Computer Vision', detail: 'Document understanding, inspection and visual recognition models.' },
      { name: 'AI Evaluation & Guardrails', detail: 'Golden datasets, regression tests, faithfulness metrics, input/output filtering and red-teaming.' },
    ],
    problems: [
      'Knowledge is locked in documents, tickets and inboxes that nobody can search effectively.',
      'AI pilots impressed in demos but nobody trusts them in production.',
      'Teams use public AI tools without governance over data or quality.',
    ],
    deliverables: [
      'Production RAG or agent services with an evaluation suite',
      'Guardrail and access-control design',
      'Observability dashboards for quality, cost and latency',
      'Operational runbooks and handover documentation',
    ],
    stack: ['OpenAI / Anthropic / open-weight models', 'pgvector, Qdrant, Weaviate', 'Python, TypeScript', 'LangGraph or custom orchestration', 'Ragas-style evaluation'],
    relatedSolutions: ['enterprise-data-knowledge-intelligence', 'customer-experience-intelligence', 'enterprise-workflow-intelligence'],
  },
  {
    slug: 'data-intelligence-engineering',
    code: 'B',
    icon: 'database',
    pillar: 'intelligence',
    title: 'Data & Intelligence Engineering',
    summary: 'Reliable data foundations, analytics and models that support real decisions.',
    description:
      'Most AI problems are really data problems. We design the pipelines, warehouses, semantic layers and models that turn operational data into indicators and forecasts that leaders can trust.',
    disciplines: [
      { name: 'Data Engineering', detail: 'Ingestion, modelling and quality controls across operational systems.' },
      { name: 'Data Pipelines', detail: 'Batch and streaming pipelines with lineage, testing and alerting.' },
      { name: 'Data Warehousing', detail: 'Cloud warehouse and lakehouse architecture sized to the problem.' },
      { name: 'Business Intelligence', detail: 'Governed metrics and dashboards that people actually use.' },
      { name: 'Machine Learning', detail: 'Supervised and unsupervised models with documented assumptions.' },
      { name: 'Predictive Analytics', detail: 'Forecasting, risk scoring and anomaly detection with explicit confidence intervals.' },
      { name: 'Decision Intelligence', detail: 'Connecting predictions to decisions, thresholds and actions.' },
    ],
    problems: [
      'Every department reports a different number for the same metric.',
      'Reporting takes days of manual spreadsheet work.',
      'Forecasts rely on intuition instead of data.',
    ],
    deliverables: ['Data architecture and target model', 'Tested pipelines and a governed warehouse', 'Metric definitions and dashboards', 'Predictive models with monitoring'],
    stack: ['PostgreSQL, BigQuery, Snowflake', 'dbt', 'Airflow / Dagster', 'Python (pandas, scikit-learn)', 'Metabase, Power BI, Superset'],
    relatedSolutions: ['predictive-decision-intelligence', 'revenue-operations-intelligence', 'enterprise-data-knowledge-intelligence'],
  },
  {
    slug: 'enterprise-software-integration',
    code: 'C',
    icon: 'code',
    pillar: 'technology',
    title: 'Enterprise Software & Integration',
    summary: 'Custom software, APIs and integration that connect the enterprise.',
    description:
      'Intelligent systems need dependable software around them. We design and build applications, APIs and integrations that connect fragmented systems, and we modernize legacy platforms without stopping the business.',
    disciplines: [
      { name: 'Custom Software Engineering', detail: 'Web applications and internal tools built for the long term.' },
      { name: 'Enterprise Application Development', detail: 'Role-based, auditable systems for core operations.' },
      { name: 'API Engineering', detail: 'Versioned, documented and secured APIs.' },
      { name: 'ERP & CRM Integration', detail: 'Reliable synchronization between core business platforms.' },
      { name: 'Legacy Modernization', detail: 'Incremental migration that reduces risk instead of rewriting everything.' },
      { name: 'SaaS Development', detail: 'Multi-tenant products with sound billing, identity and observability.' },
      { name: 'Enterprise Architecture', detail: 'Target-state architecture and the roadmap to reach it.' },
    ],
    problems: [
      'Critical data is re-typed between systems that do not talk to each other.',
      'A legacy platform blocks every new initiative.',
      'Off-the-shelf software does not fit a core process.',
    ],
    deliverables: ['Architecture decision records', 'Production applications and APIs', 'Integration layer with monitoring', 'Automated tests and CI/CD'],
    stack: ['TypeScript, Next.js, Node.js', 'Python, FastAPI', 'PostgreSQL', 'REST, GraphQL, webhooks, event queues'],
    relatedSolutions: ['enterprise-systems-modernization', 'enterprise-workflow-intelligence'],
  },
  {
    slug: 'intelligent-automation',
    code: 'D',
    icon: 'workflow',
    pillar: 'intelligence',
    title: 'Intelligent Automation',
    summary: 'Workflow orchestration and agentic automation with humans kept in control.',
    description:
      'Automation should remove repetitive work without hiding decisions. We combine deterministic workflows, document intelligence and AI agents. Human approval sits wherever a judgement carries risk.',
    disciplines: [
      { name: 'Business Process Automation', detail: 'Mapping, simplifying, then automating the steps that remain.' },
      { name: 'Workflow Orchestration', detail: 'Durable workflows with retries, error handling and audit trails.' },
      { name: 'Agentic Automation', detail: 'AI agents for tasks that need reading, judgement and tool use.' },
      { name: 'Document Intelligence', detail: 'Extraction and validation from invoices, forms and contracts.' },
      { name: 'Process Optimization', detail: 'Measuring cycle times and bottlenecks before and after automation.' },
      { name: 'Enterprise Integration Automation', detail: 'Event-driven integration across SaaS and internal systems.' },
    ],
    problems: [
      'Skilled people spend their week copying data and chasing approvals.',
      'Automations built ad hoc fail silently.',
      'Document-heavy processes do not scale with volume.',
    ],
    deliverables: ['Process baseline and automation map', 'Orchestrated workflows with monitoring', 'Exception and approval queues', 'Before/after performance measurement'],
    stack: ['n8n, Temporal, custom orchestration', 'Document AI / OCR', 'LLM agents with tool calling', 'Webhooks and message queues'],
    relatedSolutions: ['enterprise-workflow-intelligence', 'revenue-operations-intelligence'],
  },
  {
    slug: 'ai-infrastructure-operations',
    code: 'E',
    icon: 'server',
    pillar: 'technology',
    title: 'AI Infrastructure & Operations',
    summary: 'The cloud, deployment and governance layer that keeps intelligent systems running.',
    description:
      'A model in a notebook is not a system. We design the infrastructure, delivery pipelines, observability and governance controls that let AI and data systems run safely, economically and accountably.',
    disciplines: [
      { name: 'Cloud Architecture', detail: 'Secure, cost-aware architecture on major cloud providers or on-premise.' },
      { name: 'AI Infrastructure', detail: 'Inference serving, GPU usage and capacity planning when it is needed.' },
      { name: 'MLOps & LLMOps', detail: 'Versioning, evaluation gates, deployment and drift monitoring.' },
      { name: 'DevOps', detail: 'Infrastructure as code, CI/CD and environment management.' },
      { name: 'Model Deployment', detail: 'Rollout strategies with rollback and shadow testing.' },
      { name: 'Observability', detail: 'Logs, metrics, traces, and quality and cost telemetry for AI.' },
      { name: 'AI Security & Governance', detail: 'Threat modelling, access control, policy and regulatory alignment.' },
    ],
    problems: [
      'Nobody knows what the AI systems cost or how they behave in production.',
      'Releases are manual and risky.',
      'Leadership cannot answer basic AI governance questions.',
    ],
    deliverables: ['Reference architecture', 'Infrastructure as code and pipelines', 'Monitoring and alerting', 'AI governance framework and model inventory'],
    stack: ['AWS, Azure, GCP', 'Docker, Kubernetes', 'Terraform', 'OpenTelemetry, Grafana', 'MLflow'],
    relatedSolutions: ['enterprise-systems-modernization', 'enterprise-data-knowledge-intelligence'],
  },
  {
    slug: 'applied-industrial-intelligence',
    code: 'F',
    icon: 'factory',
    pillar: 'intelligence',
    title: 'Applied & Industrial Intelligence',
    summary: 'Intelligence for physical operations: equipment, sites, flows and quality.',
    description:
      'Industrial operations generate rich signals but few decisions are based on them. We connect sensors, cameras and operational systems, then build the models and interfaces that make equipment and processes observable and predictable.',
    disciplines: [
      { name: 'Industrial AI', detail: 'Models designed for noisy, sparse and safety-relevant data.' },
      { name: 'Predictive Maintenance', detail: 'Failure and degradation prediction from sensor and maintenance history.' },
      { name: 'Computer Vision', detail: 'Visual inspection, safety monitoring and counting.' },
      { name: 'Edge AI', detail: 'Optimized models that run on site when connectivity is limited.' },
      { name: 'Industrial IoT', detail: 'Sensor integration, telemetry pipelines and historians.' },
      { name: 'Operational Intelligence', detail: 'Live views of throughput, availability and quality.' },
      { name: 'Process Optimization', detail: 'Data-driven tuning of operating parameters and schedules.' },
    ],
    problems: [
      'Unplanned downtime is discovered only when equipment stops.',
      'Quality inspection is manual and inconsistent.',
      'Remote sites have poor visibility and connectivity.',
    ],
    deliverables: ['Data readiness assessment', 'Telemetry architecture', 'Validated predictive or vision models', 'Operational dashboards and alerting'],
    stack: ['MQTT, OPC UA', 'Time-series databases', 'PyTorch, ONNX', 'Edge devices (e.g. Jetson class)', 'Python'],
    relatedSolutions: ['predictive-decision-intelligence'],
  },
];

export function getCapability(slug: string) {
  return capabilities.find((c) => c.slug === slug);
}

/** Search description: the summary plus the description's first sentence when that still fits in 160 characters. */
export function capabilityMetaDescription(c: CapabilityDomain) {
  const long = `${c.summary} ${c.description.split('. ')[0]}.`;
  return long.length <= 160 ? long : c.summary;
}
