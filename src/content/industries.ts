import type { IndustryFamily } from './types';

/**
 * Strategic market families. These describe where our capabilities apply.
 * They do NOT imply existing clients in each sector.
 */
export const industries: IndustryFamily[] = [
  {
    id: 'enterprise-operations',
    icon: 'building',
    title: 'Enterprise & Business Operations',
    summary:
      'Mid-market and enterprise organizations whose growth is limited by manual processes, fragmented systems and slow access to reliable information.',
    sectors: [
      { name: 'SMEs & mid-market companies', focus: 'Integrated systems and automation sized to the organization.' },
      { name: 'Enterprise operations', focus: 'Workflow orchestration, knowledge access and shared services.' },
      { name: 'Finance & administration', focus: 'Document processing, reconciliation and reporting.' },
      { name: 'Supply chain', focus: 'Demand forecasting, inventory visibility and supplier data.' },
      { name: 'Commerce', focus: 'Order operations, customer experience and revenue analytics.' },
    ],
    challenges: ['Manual re-keying between systems', 'Reporting that takes days', 'Knowledge locked in documents and inboxes', 'Customer requests handled inconsistently'],
    capabilities: ['intelligent-automation', 'enterprise-software-integration', 'enterprise-ai-engineering', 'data-intelligence-engineering'],
  },
  {
    id: 'industrial-infrastructure',
    icon: 'factory',
    title: 'Industrial & Infrastructure Intelligence',
    summary:
      'Asset-intensive operations where downtime, safety, quality and remote visibility determine performance. This is a strategic focus area for JABADY.',
    sectors: [
      { name: 'Mining', focus: 'Equipment health, haulage and processing-plant visibility.' },
      { name: 'Manufacturing', focus: 'Quality inspection, throughput and predictive maintenance.' },
      { name: 'Energy', focus: 'Asset monitoring, load forecasting and field operations.' },
      { name: 'Logistics', focus: 'Fleet, route and warehouse operational intelligence.' },
      { name: 'Ports & infrastructure', focus: 'Flow monitoring, asset condition and scheduling.' },
    ],
    challenges: ['Unplanned equipment downtime', 'Manual, inconsistent inspection', 'Limited connectivity at remote sites', 'Sensor data collected but rarely used'],
    capabilities: ['applied-industrial-intelligence', 'data-intelligence-engineering', 'ai-infrastructure-operations'],
  },
  {
    id: 'specialized-ecosystems',
    icon: 'network',
    title: 'Specialized Digital Ecosystems',
    summary:
      'Domains where specialized data, language or regulation shape what intelligent systems must do and where purpose-built platforms create an advantage.',
    sectors: [
      { name: 'Sports technology', focus: 'Performance data, video analysis and fan engagement platforms.' },
      { name: 'Education', focus: 'Learning platforms, assessment and administrative automation.' },
      { name: 'Healthcare', focus: 'Administrative workflows and knowledge access, under strict privacy controls.' },
      { name: 'Financial technology', focus: 'Risk scoring, document processing and compliance tooling.' },
      { name: 'Language technology', focus: 'Speech and text systems, including under-resourced languages.' },
    ],
    challenges: ['Domain-specific data that generic tools handle poorly', 'Regulatory and privacy constraints', 'Need for platforms, not one-off projects'],
    capabilities: ['enterprise-ai-engineering', 'enterprise-software-integration', 'data-intelligence-engineering'],
  },
];
