/**
 * Digital & AI maturity assessment — six dimensions, four levels each.
 * Pure functions so the scoring is testable and explainable.
 */

export interface MaturityDimension {
  id: string;
  title: string;
  question: string;
  options: string[]; // index 0..3 = level 1..4
  gap: string;
  nextStep: string;
}

export const dimensions: MaturityDimension[] = [
  {
    id: 'data',
    title: 'Data maturity',
    question: 'How is operational data managed today?',
    options: [
      'Mostly in spreadsheets and individual files',
      'In business applications, but rarely combined',
      'Centralized for reporting, with some quality checks',
      'Governed platform with owners, definitions and quality monitoring',
    ],
    gap: 'Data is fragmented or untrusted, which limits reporting, automation and AI.',
    nextStep: 'Inventory key data sources, assign owners and define the ten metrics that matter most.',
  },
  {
    id: 'architecture',
    title: 'Software architecture',
    question: 'How well do your core systems work together?',
    options: [
      'Systems are isolated; data is re-typed between them',
      'Some point-to-point integrations, often fragile',
      'Most core systems integrated through APIs',
      'Documented architecture with managed, monitored integrations',
    ],
    gap: 'Integration debt makes every change slow and risky.',
    nextStep: 'Map systems and data flows, then prioritize the integrations that remove the most manual work.',
  },
  {
    id: 'automation',
    title: 'Process automation',
    question: 'How are repetitive processes handled?',
    options: [
      'Manually, step by step',
      'A few isolated automations or macros',
      'Several workflows automated with monitoring',
      'Orchestrated, measured workflows with exception handling',
    ],
    gap: 'Skilled people spend significant time on repetitive work.',
    nextStep: 'Baseline one high-volume process and pilot orchestrated automation with measurement.',
  },
  {
    id: 'ai',
    title: 'AI readiness',
    question: 'Where is your organization with AI?',
    options: [
      'No structured use of AI',
      'Individuals use public AI tools informally',
      'One or more pilots with defined use cases',
      'AI in production with evaluation and ownership',
    ],
    gap: 'AI use is either absent or ungoverned, so value and risk are both unmanaged.',
    nextStep: 'Run an opportunity assessment and select one use case with clear data and measurable value.',
  },
  {
    id: 'governance',
    title: 'Security & governance',
    question: 'How are security, access and AI risk governed?',
    options: [
      'Informal; depends on individuals',
      'Basic policies, inconsistently applied',
      'Defined access control and security practices',
      'Formal governance including AI usage, data and model risk',
    ],
    gap: 'Security and AI governance are not yet systematic.',
    nextStep: 'Define access policies, an acceptable-use policy for AI and an inventory of systems handling sensitive data.',
  },
  {
    id: 'visibility',
    title: 'Operational visibility',
    question: 'How quickly can leaders see operational performance?',
    options: [
      'Reports are compiled manually, often late',
      'Periodic dashboards, partly manual',
      'Automated dashboards for key metrics',
      'Near real-time visibility with alerts and forecasts',
    ],
    gap: 'Decisions rely on late or incomplete information.',
    nextStep: 'Automate the reporting of a small set of agreed operational metrics.',
  },
];

export const levels = [
  { min: 1, name: 'Foundational', text: 'Core processes and data are largely manual. The priority is to build reliable foundations before advanced AI.' },
  { min: 1.75, name: 'Developing', text: 'Digital systems exist but are fragmented. Integration and targeted automation will unlock the most value.' },
  { min: 2.5, name: 'Established', text: 'Solid foundations are in place. You are ready for production AI and data initiatives with measurable goals.' },
  { min: 3.25, name: 'Advanced', text: 'Mature foundations and governance. Focus on scaling intelligent systems and turning capabilities into advantage.' },
] as const;

/** answers: dimension id → selected level (1–4) */
export function scoreMaturity(answers: Record<string, number>) {
  const scored = dimensions.map((d) => ({ dimension: d, level: answers[d.id] }));
  if (scored.some((s) => !Number.isInteger(s.level) || s.level < 1 || s.level > 4)) {
    throw new Error('Every dimension needs a level between 1 and 4');
  }
  const average = scored.reduce((sum, s) => sum + s.level, 0) / scored.length;
  const level = [...levels].reverse().find((l) => average >= l.min) ?? levels[0];
  const gaps = scored
    .filter((s) => s.level <= 2)
    .sort((a, b) => a.level - b.level)
    .map((s) => s.dimension);
  const strengths = scored.filter((s) => s.level >= 3).map((s) => s.dimension);
  return { average, level, gaps, strengths, perDimension: scored };
}
