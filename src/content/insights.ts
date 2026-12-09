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
    slug: 'energy-load-forecasting-baselines',
    title: 'Energy load forecasting: beat the simple baseline first',
    excerpt:
      'Forecasting demand for a site, a feeder or a fleet of assets is a classic machine learning problem with a classic trap: models that look accurate but do no better than "same time last week". Start there.',
    description:
      'Load forecasts often look accurate yet do no better than “same time last week”. How to set baselines, avoid data traps and forecast a range you can check.',
    category: 'Data & Machine Learning',
    date: '2026-12-10',
    readingMinutes: 6,
    capabilities: ['data-intelligence-engineering', 'applied-industrial-intelligence'],
    solutions: ['predictive-decision-intelligence'],
    frontier: ['energy-climate-technology'],
    body: [
      { type: 'p', text: 'Electricity demand has strong, regular patterns: time of day, day of week, season, weather and operating schedules. That makes load forecasting look easy, and it is why a sophisticated model can report an impressive error figure while adding little over a rule a spreadsheet could apply. The first job is to know what "good" means for your forecast.' },
      { type: 'h2', text: 'Define the decision before the model' },
      { type: 'p', text: 'A forecast exists to support a decision: buying energy a day ahead, scheduling storage, planning maintenance outages or sizing a connection. The decision sets the horizon (minutes, a day, a season), the resolution (fifteen minutes or a month) and which errors are expensive. Under-forecasting a peak usually costs far more than over-forecasting a quiet night, and the evaluation should reflect that.' },
      { type: 'h2', text: 'Always compare against baselines' },
      { type: 'list', items: [
        'Persistence: the next interval looks like the last one. Hard to beat at very short horizons.',
        'Seasonal naive: the same interval yesterday, or the same interval last week.',
        'A simple regression on calendar and temperature features.',
      ] },
      { type: 'p', text: 'Report every model’s error next to these baselines, on the same test period. If a complex model does not clearly beat seasonal naive, the extra complexity is not yet earning its keep.' },
      { type: 'note', text: 'Evaluate on a period the model has never seen, in time order. Randomly shuffled test sets leak the future into training and make every model look better than it is.' },
      { type: 'h2', text: 'The data problems are the real problems' },
      { type: 'list', items: [
        'Meter gaps and resets that look like sudden drops or spikes.',
        'Daylight-saving changes that create a missing hour in spring and a duplicated hour in autumn.',
        'Weather data from a station far from the site, or forecasts replaced by observed values in training.',
        'Operational changes such as a new line, a closed building or added solar generation that make old history misleading.',
      ] },
      { type: 'p', text: 'Using observed weather to train but forecast weather in production is a common, quiet error: the model learns from information it will not have when it runs. Train on what will actually be available at forecast time.' },
      { type: 'h2', text: 'Forecast a range, not a number' },
      { type: 'p', text: 'Decisions about reserves, storage and purchasing depend on how wrong the forecast might be. Probabilistic forecasts, such as the levels demand will stay below nine times out of ten, are more useful than a single line, and they can be checked: across many days, actual demand should fall below the 90% level about 90% of the time.' },
      { type: 'h2', text: 'Plan for a changing system' },
      { type: 'p', text: 'Rooftop solar, electric vehicles, heat pumps and batteries are changing demand profiles. Monitor forecast error continuously, retrain on a schedule, and record known changes to the system so that the model is not blamed for a new building it was never told about.' },
      { type: 'note', text: 'Asset monitoring and load forecasting draw on our current industrial and data work. Storage, microgrid and energy-system optimization are part of the Energy & Climate Technology direction, which we are extending into.' },
    ],
  },
  {
    slug: 'sensing-designed-for-models',
    title: 'Design the sensing before the model: data worth learning from',
    excerpt:
      'Most industrial AI projects inherit sensors chosen for alarms and dashboards. When devices are designed with the model in mind, from sampling rate to timestamps, the data becomes far more useful.',
    description:
      'Design sensors for the model, not only the alarm: sampling rates, placement, timestamps, calibration and on-device features that make industrial data learnable.',
    category: 'Engineering',
    date: '2026-12-10',
    readingMinutes: 6,
    capabilities: ['applied-industrial-intelligence'],
    solutions: ['predictive-decision-intelligence'],
    frontier: ['embedded-systems-electronics', 'edge-physical-ai'],
    body: [
      { type: 'p', text: 'A model can only learn from what the sensor captured. Many installations were specified to trigger an alarm or draw a trend line, not to support prediction, so the signal that would reveal an early fault was never recorded. When you have the chance to choose or design the sensing, a few decisions make the difference between data that can be modelled and data that cannot.' },
      { type: 'h2', text: 'Sample fast enough, then filter properly' },
      { type: 'p', text: 'A signal has to be sampled at more than twice the highest frequency you care about, and frequencies above that limit must be filtered out before sampling or they fold back as false patterns. Bearing defects and electrical faults often show up at frequencies far higher than a once-a-second reading can see. Decide which failure modes matter first, then derive the sampling rate and the anti-aliasing filter from them.' },
      { type: 'h2', text: 'Put the sensor where the physics is' },
      { type: 'p', text: 'Placement often matters more than sensor quality. A vibration sensor bolted to a guard measures the guard. Mount close to the load path, keep mounting consistent across identical machines, and record exactly where and how each sensor is installed, because a model trained on one mounting will not transfer cleanly to another.' },
      { type: 'h2', text: 'Time is a measurement too' },
      { type: 'list', items: [
        'Timestamp at the device, at the moment of sampling, not when the data reaches a server.',
        'Synchronize clocks across devices, so signals from different machines can be compared.',
        'Record gaps explicitly; a missing value and a zero mean very different things.',
        'Keep operating context, such as speed, load and product, alongside the signal; a change in vibration can simply mean a different product.',
      ] },
      { type: 'h2', text: 'Decide what to compute on the device' },
      { type: 'p', text: 'Sending raw high-frequency data everywhere is expensive in power and bandwidth. Computing features on the device, such as spectra or statistics over a window, saves both, but discards information you may want later. A common compromise is to send features continuously and keep short raw snapshots, triggered on a schedule or on anomalies, for retraining and diagnosis.' },
      { type: 'note', text: 'Store calibration data and the sensor’s identity with every reading. When a sensor is replaced, the model needs to know, or it will treat the new sensor’s offset as a change in the machine.' },
      { type: 'h2', text: 'Plan for the device’s whole life' },
      { type: 'p', text: 'Industrial devices stay in service for years. Secure provisioning, remote configuration and over-the-air updates turn a fixed instrument into one whose sampling, features and models can evolve as you learn. Without them, every improvement means a site visit.' },
      { type: 'note', text: 'Sensor integration and telemetry are part of our industrial work today. Designing devices and electronics is a research direction at JABADY, which we intend to pursue with hardware partners.' },
    ],
  },
  {
    slug: 'post-quantum-cryptography-inventory',
    title: 'Post-quantum readiness starts with a cryptography inventory',
    excerpt:
      'Quantum computers that can break today’s public-key encryption do not exist yet, but data recorded now can be decrypted later. The first practical step is knowing where your cryptography is.',
    description:
      'Data recorded today could be decrypted by future quantum computers. A practical method for inventorying your cryptography and planning post-quantum migration.',
    category: 'Research',
    date: '2026-12-10',
    readingMinutes: 7,
    capabilities: ['ai-infrastructure-operations'],
    frontier: ['quantum-technologies'],
    body: [
      { type: 'p', text: 'Most of the public-key cryptography that protects networks, software updates and stored data relies on RSA or elliptic curves. A sufficiently large quantum computer could break both. Nobody can say with confidence when such a machine will exist, but that uncertainty is not a reason to wait, because the migration itself takes years.' },
      { type: 'h2', text: 'Why it is an engineering task today' },
      { type: 'p', text: 'Encrypted traffic and backups can be recorded now and decrypted once the capability arrives, which is often called "harvest now, decrypt later". If information must stay confidential for ten years and a migration takes five, the work has to start well before anyone announces a working quantum computer.' },
      { type: 'p', text: 'The replacement algorithms are no longer hypothetical. NIST published its first post-quantum standards in August 2024: ML-KEM for key establishment (FIPS 203), and ML-DSA and SLH-DSA for digital signatures (FIPS 204 and FIPS 205). Major browsers and TLS libraries already support hybrid key exchange that combines a classical algorithm with ML-KEM.' },
      { type: 'note', text: 'A useful test: add how long your data must stay secret to how long your migration will take. If the total reaches into the period when quantum attacks become plausible, you are already exposed.' },
      { type: 'h2', text: 'What a cryptography inventory records' },
      { type: 'p', text: 'You cannot migrate what you cannot find. Cryptography is buried in libraries, protocols, hardware and vendor products, usually without a single owner. An inventory makes it visible. For each use, record:' },
      { type: 'list', items: [
        'Where it is: system, component, library or device, and who owns it.',
        'What it does: key exchange, signatures, certificates, data at rest, code signing or authentication tokens.',
        'Which algorithms and key sizes are used, and whether they are configurable or hard-coded.',
        'How long the protected data must stay confidential, or how long a signature must remain trustworthy.',
        'Who controls the change: your team, a library upgrade, a vendor roadmap or a hardware replacement.',
      ] },
      { type: 'h2', text: 'How to build it' },
      { type: 'list', items: [
        'Scan the network: TLS and SSH endpoints reveal negotiated algorithms and certificates.',
        'Scan the code: dependency manifests and source code show which cryptographic libraries and calls are in use.',
        'Read the certificate stores and key management systems: they hold the long-lived keys.',
        'Ask the vendors: for products you cannot inspect, request their post-quantum roadmap in writing.',
        'Include the devices: embedded and industrial equipment often has the longest life and the least ability to be updated.',
      ] },
      { type: 'h2', text: 'From inventory to priorities' },
      { type: 'p', text: 'Rank each entry by two things: how long its data must stay secret, and how hard it is to change. Long-lived secrets in systems you control are the first candidates for hybrid key exchange. Hard-coded cryptography in products with long lifetimes needs a different answer: replacement plans and procurement requirements, starting now.' },
      { type: 'h2', text: 'The real goal is crypto-agility' },
      { type: 'p', text: 'The post-quantum algorithms are new, and some will be revised. The lasting benefit of this work is crypto-agility: systems where algorithms are configuration rather than code, so the next change takes weeks instead of years. Symmetric encryption and hashing are much less affected; using sufficiently long keys, such as AES-256, is generally considered adequate.' },
      { type: 'note', text: 'Quantum Technologies is a research direction at JABADY, not yet a service. This article sets out the method we are developing; we will publish more as the work matures.' },
    ],
  },
  {
    slug: 'enterprise-rag-from-demo-to-production',
    title: 'Enterprise RAG: from convincing demo to dependable system',
    excerpt:
      'Retrieval-augmented generation is how language models become useful inside organizations. Here are the engineering decisions that separate a demo from a system people can rely on.',
    description:
      'The engineering decisions that turn a retrieval-augmented generation demo into a dependable enterprise system: retrieval, access control, evaluation, citations.',
    category: 'Enterprise AI',
    date: '2026-12-09',
    readingMinutes: 8,
    capabilities: ['enterprise-ai-engineering', 'data-intelligence-engineering'],
    solutions: ['enterprise-data-knowledge-intelligence', 'customer-experience-intelligence'],
    frontier: ['next-generation-ai-data'],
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
    description:
      'Automation business cases overstate savings by ignoring supervision, exceptions and running costs. A transparent way to estimate ROI you can defend.',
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

/** Articles tagged with a capability, solution or frontier slug, newest first. */
export function getArticlesFor(kind: 'capabilities' | 'solutions' | 'frontier', slug: string) {
  return articles
    .filter((a) => a[kind]?.includes(slug))
    .sort((a, b) => b.date.localeCompare(a.date));
}
