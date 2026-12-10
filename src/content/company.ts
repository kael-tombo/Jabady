import type { BrandPillar, FAQ } from './types';
import { frontierAreas } from './frontier';
import type { FrontierStatus } from './types';

export const brandPillars: BrandPillar[] = [
  {
    id: 'consulting',
    name: 'JABADY Consulting',
    scope: 'Enterprise advisory, digital transformation, architecture, AI strategy and technology consulting.',
  },
  {
    id: 'intelligence',
    name: 'JABADY Intelligence',
    scope: 'Enterprise AI, data engineering, machine learning, intelligent automation, decision intelligence and industrial AI.',
  },
  {
    id: 'technology',
    name: 'JABADY Technology',
    scope: 'Software engineering, enterprise integration, platforms, infrastructure and technology operations.',
  },
  {
    id: 'labs',
    name: 'JABADY Labs',
    scope: 'Research, experimentation, prototypes, proprietary intellectual property and future products, including the frontier areas: robotics, embedded electronics, edge AI, energy and quantum technologies.',
  },
];

/** Homepage positioning pillars — how value is created, not org units. */
export const positioningPillars = [
  {
    title: 'Enterprise AI',
    text: 'Language models, retrieval, agents and evaluation engineered into real workflows, with guardrails and measurable quality.',
  },
  {
    title: 'Data Intelligence',
    text: 'Pipelines, warehouses and models that turn operational data into decisions people can trust and act on.',
  },
  {
    title: 'Industrial Intelligence',
    text: 'Sensor data, computer vision and edge systems that make physical operations observable and predictable.',
  },
  {
    title: 'Technology Engineering',
    text: 'The software, integration and infrastructure that every intelligent system depends on to run reliably.',
  },
];

export const challenges = [
  { problem: 'Fragmented business systems', response: 'Enterprise integration and API engineering', capability: 'enterprise-software-integration' },
  { problem: 'Manual, inefficient workflows', response: 'Workflow orchestration and agentic automation', capability: 'intelligent-automation' },
  { problem: 'Unstructured enterprise knowledge', response: 'Retrieval-augmented generation and document intelligence', capability: 'enterprise-ai-engineering' },
  { problem: 'Limited operational visibility', response: 'Operational intelligence, IoT and observability', capability: 'applied-industrial-intelligence' },
  { problem: 'Decisions without reliable data', response: 'Data engineering, BI and decision intelligence', capability: 'data-intelligence-engineering' },
  { problem: 'Legacy technology constraints', response: 'Legacy modernization and enterprise architecture', capability: 'enterprise-software-integration' },
  { problem: 'Difficulty scaling operations', response: 'Cloud architecture, DevOps and platform engineering', capability: 'ai-infrastructure-operations' },
  { problem: 'No AI governance', response: 'Evaluation, guardrails, security and AI governance', capability: 'ai-infrastructure-operations' },
];

export const methodology = [
  { step: '01', title: 'Discover', text: 'Understand business objectives, processes, systems, constraints and opportunities.' },
  { step: '02', title: 'Architect', text: 'Design the target architecture, integration strategy, security model and implementation roadmap.' },
  { step: '03', title: 'Engineer', text: 'Build, integrate, test and validate the solution against agreed acceptance criteria.' },
  { step: '04', title: 'Deploy', text: 'Move the solution into its operational environment with proper controls and documentation.' },
  { step: '05', title: 'Optimize', text: 'Monitor performance, evaluate outcomes and improve continuously.' },
];

/** Long-term model. Phases 2–4 are ambitions, not current operations. */
export const evolution = [
  { phase: 'Phase 1', title: 'Engineering & Consulting', text: 'Enterprise software, AI engineering, automation and technology consulting. This is what JABADY does today.', current: true },
  { phase: 'Phase 2', title: 'Intelligence Products', text: 'Turn problems we solve repeatedly into reusable software, platforms and intellectual property.', current: false },
  { phase: 'Phase 3', title: 'Technology Ventures', text: 'Develop independent technology products and specialized business units, including in frontier areas such as edge AI, robotics, embedded electronics and quantum technologies once real demand and delivery experience support them.', current: false },
  { phase: 'Phase 4', title: 'Global Technology Group', text: 'A structured ecosystem of technology companies and products, with a holding structure only when operationally and financially justified.', current: false },
];

export const principles = [
  { title: 'International standards', text: 'Global ambition expressed through engineering quality and professional execution, not claims.' },
  { title: 'Financial discipline', text: 'Bootstrapped by design. Services fund the company; we grow at the pace real demand supports.' },
  { title: 'Services create cash flow', text: 'Client engineering keeps us close to real operational problems and funds everything else.' },
  { title: 'Products create IP', text: 'When a problem recurs across clients, we consider turning it into reusable software.' },
  { title: 'Research creates differentiation', text: 'Labs work keeps our engineering ahead of what is merely available off the shelf.' },
  { title: 'Hard problems first', text: 'Industrial and enterprise operations are where intelligent systems create the most durable value.' },
];

export const faqs: FAQ[] = [
  {
    question: 'What does JABADY do?',
    answer:
      'JABADY is a technology and intelligence company. We design, build and operate intelligent systems for businesses and industrial operations: enterprise AI, data and decision intelligence, intelligent automation, industrial intelligence and the enterprise software and infrastructure that supports them.',
  },
  {
    question: 'Is JABADY a consultancy or a software company?',
    answer:
      'Both, deliberately. Today most of our work is consulting and engineering for clients. Our Labs develop reusable software and research. Every product is labelled with its real status, so it is always clear what is available now and what is still in development.',
  },
  {
    question: 'Does JABADY work on robotics, electronics or quantum technologies?',
    answer:
      frontierAnswer(),
    link: { label: 'See the frontier areas and their status', href: '/frontier' },
  },
  {
    question: 'How does an engagement usually start?',
    answer:
      'With one of four starter offers: a two-week AI Opportunity Sprint, or a fixed-scope pilot for a knowledge assistant, document automation or equipment health. Each has a fixed duration, a named deliverable and a point where you can stop. A successful pilot then moves to production implementation.',
    link: { label: 'Compare the starter offers', href: '/offers' },
  },
  {
    question: 'Can you guarantee a return on investment?',
    answer:
      'No responsible engineering firm can promise ROI before it understands your context. We do define measurable success criteria before building, and we use them to make go or no-go decisions at each stage.',
  },
  {
    question: 'Do you publish prices?',
    answer:
      'Not on the site. Each starter offer has one price, agreed after a 30-minute scoping call and before any work starts. Larger engagements get a scoped proposal with clear deliverables and boundaries.',
  },
  {
    question: 'Do you work internationally?',
    answer:
      'Yes. We work remotely with organizations in any region and adapt to your time zone, language and compliance requirements. English is our primary working language.',
  },
  {
    question: 'How do you handle data security and confidentiality?',
    answer:
      'We work under confidentiality agreements, follow least-privilege access, prefer deploying inside your own cloud or infrastructure, and design AI systems with evaluation, logging and access controls from the start.',
  },
];

/** Built from content/frontier.ts so the answer always matches each area's current status. */
function frontierAnswer() {
  const names = (status: FrontierStatus) => {
    const list = frontierAreas.filter((a) => a.status === status).map((a) => a.title);
    return list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}` : (list[0] ?? '');
  };
  const many = (status: FrontierStatus) => frontierAreas.filter((a) => a.status === status).length > 1;
  const parts = ['They are part of our five-to-ten-year direction, and we label each one honestly.'];
  if (names('delivering')) parts.push(`We now deliver ${names('delivering')}.`);
  if (names('extending')) parts.push(`${names('extending')} ${many('extending') ? 'grow' : 'grows'} directly out of work we deliver today, so parts of ${many('extending') ? 'them' : 'it'} ${many('extending') ? 'are' : 'is'} available now.`);
  if (names('exploring')) parts.push(`${names('exploring')} ${many('exploring') ? 'are research directions' : 'is a research direction'}: we publish our thinking and reference designs and look for research and hardware partners, but we do not offer ${many('exploring') ? 'them as services' : 'it as a service'} yet.`);
  parts.push('The Frontier page shows the current status of each area.');
  return parts.join(' ');
}
