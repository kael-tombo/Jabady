import type { Offer } from './types';

/**
 * STARTER OFFERS — the front door of the site.
 *
 * Fixed-scope, fixed-duration packages a buyer can say yes to after one call.
 * They are the same four patterns reused across every sector, which is what
 * lets a broad vision stay credible: breadth in where they apply, focus in
 * what is actually sold.
 *
 * OWNER: durations and scope are service definitions, not past results. Confirm
 * each one is something JABADY will deliver as written before publishing, and
 * never add a client count, success rate or price that is not real.
 */
export const offers: Offer[] = [
  {
    slug: 'ai-opportunity-sprint',
    title: 'AI Opportunity Sprint',
    duration: '2 weeks',
    summary: 'Find the two or three AI and automation investments worth making in your organization, sized and sequenced before you spend on building.',
    forWho: 'Leadership teams that know AI matters but have no shortlist they trust, or a long list of vendor pitches.',
    outcome: 'A prioritized roadmap: three use cases with expected value, data readiness, risk, effort and a recommended first pilot.',
    includes: [
      'Interviews with process owners and the people doing the work',
      'Review of systems, data sources and access constraints',
      'Scoring of candidate use cases on value, feasibility and risk',
      'A costed recommendation for the first pilot',
    ],
    youProvide: ['A sponsor with authority to decide', 'Four to six hours of time from process owners', 'Read access to system documentation'],
    notIncluded: ['Building or deploying software', 'Vendor selection on your behalf'],
    exit: 'You keep the roadmap whether or not you continue with JABADY.',
    projectType: 'AI & enterprise transformation',
    industries: ['enterprise-operations', 'industrial-infrastructure', 'specialized-ecosystems'],
  },
  {
    slug: 'knowledge-assistant-pilot',
    title: 'Knowledge Assistant Pilot',
    duration: '6 weeks',
    summary: 'An assistant that answers staff questions from one of your document collections, cites its sources and respects who may read what.',
    forWho: 'Teams that lose hours searching policies, contracts, procedures or technical manuals.',
    outcome: 'A working assistant on one collection, used by a pilot group, with a measured answer-quality score and a go or no-go recommendation.',
    includes: [
      'Connector to one document source, with permission sync',
      'Retrieval, citation and refusal behaviour tuned to your content',
      'An evaluation set built with your experts, scored before and after each change',
      'Usage and quality dashboard for the pilot group',
    ],
    youProvide: ['One document collection and its owner', 'Five to twenty pilot users', 'A hosting choice: your cloud or ours'],
    notIncluded: ['Company-wide rollout', 'Collections without a clear owner'],
    exit: 'Stop after week 2 if the evaluation shows the content cannot support reliable answers.',
    projectType: 'Enterprise AI system',
    solution: 'enterprise-data-knowledge-intelligence',
    demonstration: 'permission-aware-rag',
    industries: ['enterprise-operations', 'specialized-ecosystems'],
  },
  {
    slug: 'document-automation-pilot',
    title: 'Document Automation Pilot',
    duration: '6–8 weeks',
    summary: 'One high-volume document flow, such as invoices, claims or applications, extracted, checked and routed into your system with people approving the exceptions.',
    forWho: 'Finance, operations and administration teams re-keying documents between inboxes and business systems.',
    outcome: 'One document flow running in production for a pilot volume, with cycle time and exception rate measured against the starting point.',
    includes: [
      'Extraction with a confidence score for every field',
      'Validation rules against your reference data',
      'An approval queue for exceptions, with an audit trail',
      'Posting into one target system',
    ],
    youProvide: ['A sample of real documents', 'The rules your team applies today', 'API or import access to the target system'],
    notIncluded: ['More than one document type', 'Replacing your business system'],
    exit: 'Stop after week 3 if extraction accuracy on your documents misses the agreed threshold.',
    projectType: 'Enterprise AI system',
    solution: 'enterprise-workflow-intelligence',
    demonstration: 'invoice-workflow-orchestration',
    industries: ['enterprise-operations', 'specialized-ecosystems'],
  },
  {
    slug: 'equipment-health-pilot',
    title: 'Equipment Health Pilot',
    duration: '8–10 weeks',
    summary: 'Early warning of failure for one class of equipment, built from the telemetry you already collect and proven in shadow mode before it changes any maintenance plan.',
    forWho: 'Mining, manufacturing, energy and logistics operations where unplanned downtime is expensive.',
    outcome: 'A model running in shadow mode on one asset class, with its alerts compared against what actually happened and a decision on going live.',
    includes: [
      'Data readiness check on telemetry and maintenance history',
      'Feature pipeline and anomaly or degradation model',
      'Alert thresholds set against the cost of a missed failure',
      'Shadow-mode report reviewed with your maintenance team',
    ],
    youProvide: ['Telemetry for one asset class', 'Work-order or failure history', 'A maintenance lead to review alerts'],
    notIncluded: ['Installing new sensors', 'Changing maintenance plans before shadow results are reviewed'],
    exit: 'Stop after the week 2 data readiness check if the history cannot support a model; you keep the gap report.',
    projectType: 'Data & industrial intelligence',
    solution: 'predictive-decision-intelligence',
    demonstration: 'predictive-maintenance-pipeline',
    industries: ['industrial-infrastructure'],
  },
];

export function getOffer(slug: string): Offer | undefined {
  return offers.find((o) => o.slug === slug);
}

export function offersForIndustry(id: string): Offer[] {
  return offers.filter((o) => o.industries.includes(id));
}

/**
 * Design partner programme: how the first references are earned honestly.
 * OWNER: confirm the terms before publishing; do not add a discount here
 * unless it is one JABADY will actually honour.
 */
export const designPartner = {
  title: 'Design partner programme',
  text: 'We are taking on a small number of design partners for the starter offers. You get senior engineers on your problem and a direct say in what we build next. In return we ask for candid feedback and, if the work delivers, permission to describe it publicly.',
  terms: [
    'Any starter offer, scoped to your situation',
    'Founder-level involvement from first call to handover',
    'A public reference only with your written approval, and only if the outcome merits it',
  ],
};
