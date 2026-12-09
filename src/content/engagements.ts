import type { Engagement, EngagementModel } from './types';

export const engagementModels: { model: EngagementModel; text: string }[] = [
  { model: 'Strategic assessment', text: 'A fixed-scope review of objectives, systems and data, ending in a prioritized roadmap.' },
  { model: 'Architecture & technical advisory', text: 'Senior guidance on architecture, vendor choices and technical risk.' },
  { model: 'Proof of concept', text: 'A time-boxed test of feasibility on your data, with explicit success criteria.' },
  { model: 'MVP development', text: 'The smallest production-grade version that real users can rely on.' },
  { model: 'Production implementation', text: 'Full delivery with integration, security, testing and documentation.' },
  { model: 'Dedicated engineering', text: 'A JABADY engineering capacity embedded in your roadmap.' },
  { model: 'Managed operations', text: 'We monitor, maintain and improve systems after go-live.' },
];

export const engagements: Engagement[] = [
  {
    slug: 'ai-enterprise-transformation',
    title: 'AI & Enterprise Transformation',
    audience: 'Executives and transformation leads deciding where AI and modernization should create value first.',
    problem: 'Many possible initiatives, unclear priorities, and a risk of funding pilots that never reach production.',
    deliverables: ['Opportunity and readiness assessment', 'Prioritized use-case portfolio', 'Target architecture', 'Phased roadmap with success criteria', 'AI governance baseline'],
    boundaries: ['Does not include implementation unless separately scoped', 'Recommendations depend on access to the people, systems and data involved'],
    stages: ['Discovery interviews', 'Systems & data review', 'Opportunity scoring', 'Roadmap and decision workshop'],
    models: ['Strategic assessment', 'Architecture & technical advisory'],
  },
  {
    slug: 'enterprise-ai-systems',
    title: 'Enterprise AI Systems',
    audience: 'Organizations ready to put AI assistants, agents or intelligent workflows into production.',
    problem: 'AI pilots that impress in demos but lack the evaluation, integration and controls needed for production use.',
    deliverables: ['Production AI service or workflow', 'Evaluation suite and quality thresholds', 'Integration with systems of record', 'Guardrails and access controls', 'Runbooks and handover'],
    boundaries: ['Model provider costs are billed separately or paid directly by the client', 'Quality targets are defined against an agreed evaluation set'],
    stages: ['Use-case definition', 'Proof of concept', 'Production build', 'Controlled rollout'],
    models: ['Proof of concept', 'MVP development', 'Production implementation'],
  },
  {
    slug: 'data-industrial-intelligence',
    title: 'Data & Industrial Intelligence',
    audience: 'Operations, data and engineering leaders who need reliable data foundations, analytics or predictive models.',
    problem: 'Valuable operational, sensor or transaction data that does not yet support timely decisions.',
    deliverables: ['Data readiness assessment', 'Pipelines and data platform', 'Dashboards and metric definitions', 'Validated predictive or vision models', 'Monitoring and retraining process'],
    boundaries: ['Model performance depends on data history and quality, which we assess first', 'On-site hardware installation is coordinated with your teams or partners'],
    stages: ['Data assessment', 'Foundation build', 'Model prototype & backtest', 'Pilot and operationalization'],
    models: ['Strategic assessment', 'Proof of concept', 'Production implementation'],
  },
  {
    slug: 'managed-ai-technology-operations',
    title: 'Managed AI & Technology Operations',
    audience: 'Teams that need intelligent systems kept healthy after go-live without building a full in-house operations team.',
    problem: 'Systems degrade after launch as data drifts, APIs change, models are updated and costs grow unnoticed.',
    deliverables: ['Monitoring and alerting', 'Incident response within agreed hours', 'Model and prompt quality reviews', 'Cost reporting', 'Continuous improvement backlog'],
    boundaries: ['Service levels are defined per contract', 'Covers systems we built or have formally onboarded'],
    stages: ['Onboarding & baseline', 'Steady-state operations', 'Periodic review'],
    models: ['Managed operations', 'Dedicated engineering'],
  },
  {
    slug: 'proprietary-software-platforms',
    title: 'Proprietary Software & Platforms',
    audience: 'Organizations building a software product or internal platform, and partners interested in JABADY Labs products.',
    problem: 'A product or platform idea that needs sound architecture and engineering to reach real users.',
    deliverables: ['Product and technical discovery', 'Architecture', 'MVP', 'Production platform with CI/CD and observability'],
    boundaries: ['Intellectual property ownership is agreed in the contract', 'Go-to-market activities are not included'],
    stages: ['Discovery', 'Architecture', 'MVP', 'Scale'],
    models: ['MVP development', 'Production implementation', 'Dedicated engineering'],
  },
];
