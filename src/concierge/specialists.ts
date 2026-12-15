/**
 * The areas Jabady AI can concentrate on. One assistant, not five: the choice tells it how to
 * approach the visitor's question (see turnContext), and never widens what it may claim or do.
 */
export const specialistIds = ['strategy', 'engineering', 'industry', 'research', 'products'] as const;
export type SpecialistId = (typeof specialistIds)[number];
type Pair = [en: string, fr: string];

export interface Specialist { id: SpecialistId; name: Pair; helps: Pair; questions: Pair[]; /** Sent to the model. */ approach: string }

export const specialists: Specialist[] = [
  {
    id: 'strategy', name: ['Strategy', 'Stratégie'],
    helps: ['Finds where AI or automation would pay off first, and where it would not.', 'Repère où l’IA ou l’automatisation serait rentable en premier, et où elle ne le serait pas.'],
    questions: [
      ['Which process should we automate first?', 'Quel processus automatiser en premier ?'],
      ['How do I assess our AI readiness?', 'Comment évaluer notre maturité IA ?'],
      ['Which starter offer fits a first project?', 'Quelle offre de démarrage pour un premier projet ?'],
    ],
    approach: 'Focus on business value: the process, its volume and cost, the decision owner, risks and the smallest useful first step. Say so when AI is not the right answer.',
  },
  {
    id: 'engineering', name: ['Engineering', 'Ingénierie'],
    helps: ['Outlines an architecture, its trade-offs and what your data has to look like.', 'Esquisse une architecture, ses compromis et ce que vos données doivent permettre.'],
    questions: [
      ['How would you build an assistant on our documents?', 'Comment construire un assistant sur nos documents ?'],
      ['How do you keep an AI agent under control?', 'Comment garder un agent IA sous contrôle ?'],
      ['Can this run on our own servers?', 'Est-ce possible sur nos propres serveurs ?'],
    ],
    approach: 'Answer as a senior engineer: components, data flow, integration, evaluation, security and the main trade-offs. State assumptions and what must be measured.',
  },
  {
    id: 'industry', name: ['Industry', 'Industrie'],
    helps: ['Starts from a site, a machine or a supply chain, and proposes a pilot you can measure.', 'Part d’un site, d’une machine ou d’une chaîne logistique et propose un pilote mesurable.'],
    questions: [
      ['What could a first pilot look like in mining?', 'À quoi ressemblerait un premier pilote dans les mines ?'],
      ['How can we predict equipment failures?', 'Comment prévoir les pannes d’équipement ?'],
      ['What works with poor connectivity?', 'Que faire avec une mauvaise connexion ?'],
    ],
    approach: 'Focus on operations: the site, equipment, people, connectivity and current process. Propose a pilot with a baseline and a measure of success. Industry pages are possible applications, not client work.',
  },
  {
    id: 'research', name: ['Research', 'Recherche'],
    helps: ['Explains our open questions, how we would test them and how to take part.', 'Explique nos questions ouvertes, la façon de les tester et comment y participer.'],
    questions: [
      ['What are you researching in Malagasy language AI?', 'Que cherchez-vous en IA pour le malgache ?'],
      ['How can a university work with you?', 'Comment une université peut-elle collaborer ?'],
      ['What does sovereign computing mean here?', 'Que signifie le calcul souverain ici ?'],
    ],
    approach: 'Focus on the question, the method, the baseline and the evidence still missing. Never present a research interest as a result or a product.',
  },
  {
    id: 'products', name: ['Products', 'Produits'],
    helps: ['Tells you what you can use today, what is a prototype and what is only a proposal.', 'Indique ce qui est utilisable, ce qui est un prototype et ce qui reste une proposition.'],
    questions: [
      ['What can I use today?', 'Que puis-je utiliser aujourd’hui ?'],
      ['What is Central Brain?', 'Qu’est-ce que Central Brain ?'],
      ['How can I estimate the return on automation?', 'Comment estimer le retour d’une automatisation ?'],
    ],
    approach: 'Lead with the maturity label of every product mentioned. Point to the free tools when they help, and to the team for anything not yet available.',
  },
];

export const specialist = (id: SpecialistId) => specialists.find((s) => s.id === id)!;
