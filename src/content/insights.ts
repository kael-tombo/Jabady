import type { Article, InsightCategory } from './types';

export const insightCategories: InsightCategory[] = [
  'Engineering',
  'Enterprise AI',
  'Industrial Intelligence',
  'Data & Machine Learning',
  'Technology Strategy',
  'Research',
  'Case Studies',
];

/**
 * Articles are authored by "JABADY Engineering" until named authors are
 * confirmed. They contain no client anecdotes or unverified statistics.
 */
export const articles: Article[] = [
  {
    slug: 'enterprise-rag-from-demo-to-production',
    title: 'Enterprise RAG: from convincing demo to dependable system',
    excerpt:
      'Retrieval-augmented generation is how language models become useful inside organizations. Here are the engineering decisions that separate a demo from a system people can rely on.',
    category: 'Enterprise AI',
    date: '2026-12-09',
    readingMinutes: 8,
    capabilities: ['enterprise-ai-engineering', 'data-intelligence-engineering'],
    solutions: ['enterprise-data-knowledge-intelligence', 'customer-experience-intelligence'],
    body: [
      { type: 'p', text: 'Retrieval-augmented generation (RAG) gives a language model the relevant passages from your own documents at the moment it answers. Done well, the model answers from current, authoritative sources, cites them, and says when the answer is not available. Done poorly, it produces fluent answers that nobody can verify.' },
      { type: 'h2', text: 'Retrieval, not the model, decides quality' },
      { type: 'p', text: 'Fine-tuning changes how a model writes. It is a poor way to teach it facts that change every week. RAG keeps knowledge outside the model, where it can be updated, permissioned and audited. That also means most quality problems are retrieval problems: if the right passage never reaches the model, no prompt will fix the answer.' },
      { type: 'h2', text: 'The components of a production RAG system' },
      { type: 'list', items: [
        'Ingestion: connectors that track changes and source permissions, not one-off uploads.',
        'Chunking: section-aware for policies, turn-based for conversations, overlapping windows for technical material.',
        'Indexing: dense embeddings plus a keyword index, because identifiers and product codes defeat pure vector search.',
        'Retrieval: hybrid search, metadata filters and a reranker before generation.',
        'Generation: instructions to answer only from the supplied context and to cite every claim.',
        'Evaluation and telemetry: measured quality, cost and latency for every change.',
      ] },
      { type: 'h2', text: 'Access control belongs at query time' },
      { type: 'p', text: 'An assistant must never reveal a passage the user could not open in the source system. Permissions have to travel with every chunk and be enforced as a filter before retrieval results reach the model. Filtering the final answer is too late, because the model has already read the content.' },
      { type: 'h2', text: 'Measure before you tune' },
      { type: 'p', text: 'Build an evaluation set early: real questions, the passages that should answer them, and reference answers. Track retrieval precision, answer faithfulness to the context and answer relevance. Every change to chunking, models or prompts is then a measured experiment instead of a matter of opinion.' },
      { type: 'note', text: 'If a system answers the questions it was demonstrated with but fails on everyday user questions, look at chunking and retrieval before changing the model.' },
      { type: 'h2', text: 'Citations build trust' },
      { type: 'p', text: 'Citations let users check an answer in seconds, and they give engineers a direct way to diagnose failures. A system that cites its sources can be trusted incrementally. A system that does not will be abandoned the first time it is confidently wrong.' },
    ],
  },
  {
    slug: 'honest-automation-roi',
    title: 'How to estimate automation ROI without fooling yourself',
    excerpt:
      'Most automation business cases overstate savings because they ignore supervision, exceptions and operating costs. A transparent model is less exciting and far more useful.',
    category: 'Technology Strategy',
    date: '2026-12-09',
    readingMinutes: 6,
    capabilities: ['intelligent-automation'],
    solutions: ['enterprise-workflow-intelligence'],
    body: [
      { type: 'p', text: 'An automation business case has to survive contact with reality. The usual mistake is to multiply hours spent by an hourly rate and call the result a saving. Real automation rarely covers every case, it needs supervision, and it has running costs.' },
      { type: 'h2', text: 'Start from a measured baseline' },
      { type: 'p', text: 'Count the people involved, the time each instance takes and how often it occurs. Sample real cases instead of relying on estimates from memory. The baseline is also what you will measure the result against later.' },
      { type: 'h2', text: 'Use coverage, not perfection' },
      { type: 'p', text: 'Automation coverage is the share of work the system can complete without help. Exceptions, unusual documents and edge cases remain with people. Model coverage as a range, conservative and expected, rather than a single optimistic number.' },
      { type: 'h2', text: 'Subtract what automation costs to run' },
      { type: 'list', items: [
        'Implementation cost: design, build, integration and testing.',
        'Recurring operating cost: hosting, licences, model usage and maintenance.',
        'Human supervision: reviewing exceptions and monitoring quality.',
      ] },
      { type: 'h2', text: 'Report payback, and state your confidence' },
      { type: 'p', text: 'Net annual impact is gross savings minus operating and supervision costs. Payback is implementation cost divided by net monthly impact. State the assumptions next to the result, and say how confident you are in each input. If the case only works under the optimistic assumptions, that is important information too.' },
      { type: 'note', text: 'Our ROI calculator follows this model and shows every assumption. Its output is an indicative estimate, not a commitment.' },
    ],
  },
  {
    slug: 'predictive-maintenance-data-readiness',
    title: 'Predictive maintenance starts with data readiness, not models',
    excerpt:
      'Before choosing an algorithm, answer four questions about your equipment data. They decide whether prediction is possible and how much warning it can give.',
    category: 'Industrial Intelligence',
    date: '2026-12-09',
    readingMinutes: 7,
    capabilities: ['applied-industrial-intelligence', 'data-intelligence-engineering'],
    solutions: ['predictive-decision-intelligence'],
    body: [
      { type: 'p', text: 'Predictive maintenance promises fewer unplanned stops and better-planned interventions. Whether it can deliver depends less on the model than on the data available about the equipment and its failures.' },
      { type: 'h2', text: 'Four readiness questions' },
      { type: 'list', items: [
        'Signals: which sensors exist, at what sampling rate, and how reliably are they stored?',
        'Failure history: are failures and interventions recorded in work orders with dates and causes?',
        'Operating context: can we tell load, speed and operating mode apart from degradation?',
        'Decision value: how much does an earlier warning change what maintenance teams can do?',
      ] },
      { type: 'h2', text: 'When failures are rare' },
      { type: 'p', text: 'Well-maintained equipment fails rarely, which leaves few examples to learn from. Anomaly detection and degradation trends against a healthy baseline are often more practical than classifiers trained on failure labels. Physical knowledge of the equipment remains essential for choosing features and thresholds.' },
      { type: 'h2', text: 'Validate in shadow mode' },
      { type: 'p', text: 'Run the model alongside current practice before it influences decisions. Compare its warnings with what actually happened, tune alert thresholds to the real cost of false alarms and missed failures, and involve the maintenance team in reviewing every alert.' },
      { type: 'h2', text: 'Design for the site, not the lab' },
      { type: 'p', text: 'Remote sites often have intermittent connectivity. Edge processing with local buffering keeps critical detection working offline and synchronizes when the link returns. The architecture has to fit operational reality before any model can create value.' },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

/** Other articles to read next: same category first, then newest. */
export function getRelatedArticles(slug: string, limit = 2) {
  const current = getArticle(slug);
  return articles
    .filter((a) => a.slug !== slug)
    .sort((a, b) => {
      const sameA = a.category === current?.category ? 1 : 0;
      const sameB = b.category === current?.category ? 1 : 0;
      return sameB - sameA || b.date.localeCompare(a.date);
    })
    .slice(0, limit);
}

/** Articles tagged with a capability or solution slug, newest first. */
export function getArticlesFor(kind: 'capabilities' | 'solutions', slug: string) {
  return articles
    .filter((a) => a[kind]?.includes(slug))
    .sort((a, b) => b.date.localeCompare(a.date));
}
