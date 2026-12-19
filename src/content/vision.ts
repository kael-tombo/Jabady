/**
 * VISION, PHILOSOPHY AND LONG-TERM DIRECTION — single source of truth.
 *
 * Rendered on /company/vision, summarized on /company, and reused by Labs.
 * Everything beyond Horizon 1 is an ambition and is labelled as one. Each
 * horizon names the gate that must be true before the company moves to it,
 * so the long-term story stays tied to evidence rather than to wishes.
 *
 * One idea runs through all of it: technology designed for the conditions most technology ignores.
 * The French text is in fr/vision.ts; change both together.
 */

/** Why the company exists. */
export const purpose =
  'Make advanced technology work for the people and places it usually leaves out: on unreliable connections, in under-served languages, on modest budgets, and under the control of those who depend on it.';

/** The world we are working toward, and our role in it. */
export const vision =
  'A world where knowledge from any country can become technology used in every country. We want Madagascar to be a place where that technology is invented, not only a place where it arrives.';

/** The conditions we design for, and what each one changes in how we work. Commitments, not results. */
export const conditions = [
  { title: 'Connections drop', text: 'We decide what must keep working offline before we choose where a system runs.', link: { label: 'Private and local computing', path: 'technologies/sovereign' } },
  { title: 'Records are incomplete', text: 'We check your data first, and tell you when it cannot support the system you have in mind.', link: { label: 'How a pilot starts', path: 'offers' } },
  { title: 'Teams work in several languages', text: 'We test with the words people actually use, not only with clean English.', link: { label: 'Language technology', path: 'technologies/language' } },
  { title: 'Every expense must earn its place', text: 'A first project has a fixed scope and a point where you can stop.', link: { label: 'Starter offers', path: 'offers' } },
];

/** Long-range ambition, distinct from present operating capacity. */
export const longRangeVision = {
  horizon: '2027–2040+',
  statement: 'A Madagascar-rooted network of engineering, research and product ventures that can turn locally grounded knowledge into technology used around the world.',
  foundations: [
    { title: 'People and knowledge', text: 'Grow engineering and research capability through practical education, open tools and partnerships with Malagasy communities, universities and industry.' },
    { title: 'Shared foundations', text: 'Build reusable, secure computing, language, data and evaluation foundations that help independent products work together.' },
    { title: 'Real-world systems', text: 'Connect software, intelligence and physical operations in energy, agriculture, industry, finance, health, mobility and scientific work.' },
    { title: 'Independent ventures', text: 'Let validated product teams grow into focused businesses with clear ownership, sustainable economics and open interfaces.' },
  ],
  principles: [
    'Create with local partners and share credit, value and decision rights.',
    'Use global standards and portable interfaces so customers can integrate and leave.',
    'Match autonomy to evidence, consent and the consequence of failure.',
    'Invest in new disciplines when talent, demand, partners and funding are ready.',
  ],
} as const;

/** Classic positioning statement: for whom, what we are, unlike what, because. */
export const positioning = {
  forWho:
    'Organizations whose results depend on operations: enterprises running complex processes, and industrial sites where downtime, quality and visibility decide performance.',
  whatWeAre:
    'The engineering partner that builds AI, data and software systems for real conditions, from the reading on a sensor or the record in an ERP to the decision a person makes with it.',
  unlike:
    'Consultancies that stop at the strategy deck, and products designed for perfect connections, clean data and a single language.',
  because:
    'We start from your constraints, test on your own data with an exit at every stage, engineer the whole system, and leave you able to inspect it, run it and move it elsewhere.',
};

export const beliefs = [
  {
    title: 'Constraints are the design brief',
    text: 'Poor connectivity, sparse data, under-resourced languages and tight budgets are where generic AI fails and where engineering matters most. We design for them first.',
  },
  {
    title: 'Decisions first',
    text: 'Value comes from better decisions, not from a model or a platform. We measure the decision a system improves, not the technology it uses.',
  },
  {
    title: 'Operations before demos',
    text: 'A system counts when it runs in production, with real access rules, real data and real users. A convincing demo is where the work starts.',
  },
  {
    title: 'Evidence before scale',
    text: 'Every engagement has a point where it can stop. We would rather end a project early than build one that will not pay off.',
  },
  {
    title: 'Own what recurs',
    text: 'When we solve the same problem twice, it becomes a reusable component and then a product. Clients get proven parts; the company builds lasting intellectual property.',
  },
  {
    title: 'Honest by default',
    text: 'Real status labels, no invented clients, no promised numbers. Trust compounds faster than any marketing claim.',
  },
];

/** Anti-goals: the shapes the company refuses to grow into. */
export const antiGoals = [
  { title: 'Not a body shop', text: 'We do not rent engineers by the hour without owning the outcome.' },
  { title: 'Not a hype follower', text: 'We enter a frontier area only when real demand and delivery experience support it.' },
  { title: 'Not a black box', text: 'Clients can inspect, operate and own what we build for them.' },
  { title: 'Not faster than the evidence', text: 'The company grows at the pace that paying clients and working systems justify.' },
];

export interface Horizon {
  phase: string;
  timeframe: string;
  title: string;
  text: string;
  /** What must be true before moving to the next horizon. */
  gate: string;
  current: boolean;
}

/**
 * The flywheel over time: services fund and inform products, products combine
 * into sector platforms, platforms and Labs research seed ventures.
 */
export const horizons: Horizon[] = [
  {
    phase: 'Horizon 1',
    timeframe: 'Years 0–2',
    title: 'Engineering foundations',
    text: 'Solve costly operational problems for enterprises and industrial sites, starting with fixed-scope offers. Build shared parts, such as the Jabady Concierge and Central Brain, that later products can reuse.',
    gate: 'Each starter offer delivered for several clients with referenceable results, and the same components rebuilt more than once.',
    current: true,
  },
  {
    phase: 'Horizon 2',
    timeframe: 'Years 2–5',
    title: 'Adjacent products',
    text: 'Test product demand in financial software, security, digital trust and geospatial analysis. Compare industrial digital twins with simpler decision tools before funding them.',
    gate: 'Products with paying customers who did not arrive through a services engagement.',
    current: false,
  },
  {
    phase: 'Horizon 3',
    timeframe: 'Years 5–10',
    title: 'Deep technology and ventures',
    text: 'Pursue robotics software, embedded intelligence, scientific computing and bioinformatics with specialist partners. A venture needs repeat demand and independent financing.',
    gate: 'A platform or venture that stands on its own revenue and its own team.',
    current: false,
  },
  {
    phase: 'Horizon 4',
    timeframe: 'Years 10–14 and beyond',
    title: 'Frontier research',
    text: 'Explore quantum computing, computational biology and hardware co-design if research partnerships and reproducible baselines justify the investment.',
    gate: 'Independent replication, research governance, patient capital and a qualified team.',
    current: false,
  },
  {
    phase: 'Horizon 5',
    timeframe: '2040 and beyond',
    title: 'A global technology network rooted in Madagascar',
    text: 'Connect locally grounded research, interoperable infrastructure and independently validated ventures. Support teams that turn knowledge from Madagascar and partner regions into technology adopted across borders. This is a long-term ambition, not a forecast or current operating footprint.',
    gate: 'Durable research and education partnerships, locally shared value, repeatable venture formation and international customers with independently verified results.',
    current: false,
  },
];

/**
 * Where the vision reaches, domain by domain. `now` states what is offered
 * today (not past client work); `later` is the long-term ambition.
 */
export const reach = [
  {
    domain: 'Enterprise operations',
    now: 'Workflow, document and knowledge systems, starting with the starter offers.',
    later: 'An intelligence layer for back offices: products for documents, knowledge and decisions.',
  },
  {
    domain: 'Industry & infrastructure',
    now: 'Equipment health pilots, data foundations and operational visibility.',
    later: 'Platforms for mines, plants, ports and logistics that run at the edge, on site.',
  },
  {
    domain: 'Energy & climate',
    now: 'Forecasting and asset monitoring, growing out of industrial work.',
    later: 'Intelligence for grids, storage and the measurement of emissions.',
  },
  {
    domain: 'Health & education',
    now: 'Administrative workflows and knowledge access under strict privacy controls.',
    later: 'Platforms for health administration and learning that work in low-resource settings.',
  },
  {
    domain: 'Finance',
    now: 'Explore document review and risk software. No financial services are offered.',
    later: 'Compliance and risk products for regulated mid-market institutions.',
  },
  {
    domain: 'Language technology',
    now: 'A Labs research direction.',
    later: 'Speech and text systems for languages large models serve poorly, as a foundation for every other domain.',
  },
  {
    domain: 'Physical systems',
    now: 'Robotics and embedded electronics are research directions; edge AI is extending from current work.',
    later: 'Ventures that put intelligence into machines, devices and robots working alongside people.',
  },
];
