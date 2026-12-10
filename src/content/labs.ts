import type { Demonstration, Product, ProductStatus } from './types';

export const productStatusLabel: Record<ProductStatus, string> = {
  available: 'Available',
  'active-development': 'Active development',
  research: 'Research',
  roadmap: 'Future roadmap',
};

/**
 * PRODUCTS — OWNER INPUT REQUIRED for anything beyond the free tools.
 *
 * The two tools below are real and usable on this site today, so they are
 * listed as available. The owner has confirmed that other JABADY products
 * exist but has not yet supplied names or statuses: add each one here with
 * its true status. Never add a product, user count or traction figure that
 * is not real.
 */
export const products: Product[] = [
  {
    name: 'Automation ROI Calculator',
    category: 'Free tool',
    description: 'Estimates the net annual impact and payback of automating a process, including the operating and supervision costs most calculators leave out. Every assumption is visible and editable.',
    targetCustomer: 'Operations and finance leads building a business case',
    problem: 'Automation business cases that count the savings and ignore the running costs',
    status: 'available',
    capabilities: ['Intelligent automation', 'Business case'],
    cta: { label: 'Use the calculator', href: '/tools/roi-calculator' },
  },
  {
    name: 'Digital & AI Maturity Assessment',
    category: 'Free tool',
    description: 'Six questions across data, architecture, automation, AI readiness, governance and operational visibility. Returns a maturity level, the main gaps and the next steps worth taking.',
    targetCustomer: 'Leadership teams deciding where to start',
    problem: 'No shared, honest picture of readiness before investing in AI',
    status: 'available',
    capabilities: ['AI strategy', 'Readiness'],
    cta: { label: 'Take the assessment', href: '/tools/maturity-assessment' },
  },
];

/**
 * Research directions — areas of exploration, explicitly NOT products.
 */
export const researchAreas = [
  { title: 'Evaluation of enterprise AI systems', text: 'Methods to measure faithfulness, robustness and drift of retrieval and agent systems over time.' },
  { title: 'Industrial signals at the edge', text: 'Lightweight anomaly detection for equipment telemetry under limited connectivity.' },
  { title: 'Language technology for under-resourced languages', text: 'Speech and text processing for languages that large commercial models serve poorly.' },
  { title: 'Decision intelligence patterns', text: 'Reusable patterns that connect predictions, decision thresholds and human accountability.' },
  { title: 'Robot fleets and enterprise systems', text: 'How robots can take tasks from, and report status to, the systems that already plan operations.' },
  { title: 'Post-quantum migration', text: 'Practical methods and tooling for finding and replacing cryptography that quantum computers could break.' },
];

/**
 * ENGINEERING DEMONSTRATIONS.
 *
 * JABADY has no published client case studies yet. These are reference
 * architectures that show how we approach a class of problem. Each one is
 * labelled with its true nature. Change `kind` only when it becomes true,
 * e.g. to 'Prototype' once a working build exists.
 */
export const demonstrations: Demonstration[] = [
  {
    slug: 'permission-aware-rag',
    title: 'Permission-aware enterprise knowledge assistant',
    kind: 'Illustrative scenario',
    domain: 'Enterprise AI',
    summary:
      'Reference architecture for an assistant that answers employee questions from internal documents. It cites its sources and never retrieves a document the user is not allowed to open.',
    architecture: ['Source connectors with ACL sync', 'Hybrid keyword + vector retrieval', 'Reranking and citation enforcement', 'Evaluation set with faithfulness scoring', 'Usage and quality telemetry'],
    whatItShows: ['How access control is enforced at query time, not just at ingestion', 'How answer quality is measured before and after each change'],
    article: 'enterprise-rag-from-demo-to-production',
    solution: 'enterprise-data-knowledge-intelligence',
  },
  {
    slug: 'invoice-workflow-orchestration',
    title: 'Document-to-ERP workflow with human approval',
    kind: 'Illustrative scenario',
    domain: 'Intelligent Automation',
    summary:
      'Reference design for processing supplier invoices. Extraction runs with confidence scores, rules validate against purchase orders, and an approval queue handles exceptions before anything reaches the ERP.',
    architecture: ['Inbox and upload intake', 'Document extraction with per-field confidence', 'Three-way matching rules', 'Exception and approval console', 'ERP posting with audit trail'],
    whatItShows: ['Where automation stops and accountable human approval starts', 'How cycle time and exception rate are instrumented from day one'],
    article: 'honest-automation-roi',
    solution: 'enterprise-workflow-intelligence',
  },
  {
    slug: 'predictive-maintenance-pipeline',
    title: 'Predictive maintenance for rotating equipment',
    kind: 'Illustrative scenario',
    domain: 'Industrial Intelligence',
    summary:
      'Reference pipeline from vibration and temperature telemetry to maintenance alerts, designed for sites with intermittent connectivity.',
    architecture: ['Edge gateway with local buffering', 'Time-series store and feature pipeline', 'Anomaly and degradation models', 'Alert thresholds tied to maintenance cost', 'Feedback loop from work orders'],
    whatItShows: ['How a model is validated in shadow mode before it influences maintenance plans', 'How to proceed when failure history is sparse'],
    article: 'predictive-maintenance-data-readiness',
    solution: 'predictive-decision-intelligence',
  },
  {
    slug: 'robot-fleet-enterprise-integration',
    title: 'Robot fleet connected to enterprise systems',
    kind: 'Illustrative scenario',
    domain: 'Robotics · Frontier',
    summary:
      'Reference design for connecting a fleet of mobile robots to warehouse and maintenance systems, so robots take tasks from the systems that already plan the work and report their status back to the people who run the site. It is a design, not a build: robotics is a research direction for JABADY.',
    architecture: ['Task bridge from warehouse or ERP systems to the fleet manager', 'Vendor-neutral fleet API over ROS 2', 'Simulation for layout and load testing', 'Robot health telemetry into the maintenance system', 'Operator console with override and audit log'],
    whatItShows: ['How robots can take work from existing planning systems rather than a separate tool', 'Where people supervise, override and audit what robots do'],
    frontier: 'robotics-autonomous-systems',
  },
];
