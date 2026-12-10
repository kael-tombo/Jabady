/**
 * VISION, PHILOSOPHY AND LONG-TERM DIRECTION — single source of truth.
 *
 * Rendered on /company/vision, summarized on /company, and reused by Labs.
 * Everything beyond Horizon 1 is an ambition and is labelled as one. Each
 * horizon names the gate that must be true before the company moves to it,
 * so the long-term story stays tied to evidence rather than to wishes.
 */

/** Why the company exists. */
export const purpose =
  'Put working intelligence into the operations that run economies, including the places, languages and organizations that off-the-shelf AI serves poorly.';

/** The world we are working toward, and our role in it. */
export const vision =
  'Every organization that runs real operations, wherever it is and whatever language it works in, has intelligent systems it can trust, own and afford. JABADY intends to be the engineering group that builds them: first as a partner, then through products, sector platforms and ventures.';

/** Classic positioning statement: for whom, what we are, unlike what, because. */
export const positioning = {
  forWho:
    'Organizations whose results depend on operations: enterprises running complex processes, and industrial sites where downtime, quality and visibility decide performance.',
  whatWeAre:
    'The engineering partner that builds AI, data and automation systems that run inside those operations, from the data on a sensor or in an ERP to the decision a person makes with it.',
  unlike:
    'Consultancies that stop at the strategy deck, and platform vendors that sell one tool for every problem.',
  because:
    'We start with a fixed-scope pilot on your own data, keep an exit at every stage, engineer the whole system, and turn what we solve repeatedly into products you can rely on.',
};

export const beliefs = [
  {
    title: 'Intelligence, not technology',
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
    title: 'Constraints are the design brief',
    text: 'Poor connectivity, sparse data, under-resourced languages and tight budgets are where generic AI fails and where engineering matters most. We design for them first.',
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
    title: 'Engineering partner',
    text: 'Starter offers and client engineering across enterprise and industrial operations. Services fund the company and show us which problems recur. This is what JABADY does today.',
    gate: 'Each starter offer delivered for several clients with referenceable results, and the same components rebuilt more than once.',
    current: true,
  },
  {
    phase: 'Horizon 2',
    timeframe: 'Years 2–5',
    title: 'Intelligence products',
    text: 'The components we rebuild most become products: a knowledge assistant platform, a document automation engine and an equipment health service, each grown from a starter offer.',
    gate: 'Products with paying customers who did not arrive through a services engagement.',
    current: false,
  },
  {
    phase: 'Horizon 3',
    timeframe: 'Years 5–10',
    title: 'Sector platforms and ventures',
    text: 'Products combine into platforms for specific sectors such as industrial operations, energy, health administration, education and finance. Frontier areas such as edge AI, energy systems, robotics and embedded electronics become ventures where demand and delivery experience support them.',
    gate: 'A platform or venture that stands on its own revenue and its own team.',
    current: false,
  },
  {
    phase: 'Horizon 4',
    timeframe: 'Beyond 10 years',
    title: 'Technology group',
    text: 'A group of companies sharing engineering, data and research foundations: Labs as the research core, services as the field team close to real problems, and ventures as independent businesses. A holding structure only when operationally and financially justified.',
    gate: 'Set by the businesses themselves, not by this page.',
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
    now: 'Document processing, risk scoring and compliance tooling.',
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
