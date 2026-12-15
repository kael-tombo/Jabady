/**
 * What a visitor can come to Jabady AI for. One assistant, not six: the mode tells it how to approach
 * the question (see turnContext), and never widens what it may claim or do.
 */
export const modeIds = ['explore', 'solve', 'opportunities', 'products', 'research', 'build'] as const;
export type ModeId = (typeof modeIds)[number];
type Pair = [en: string, fr: string];

export interface Mode {
  id: ModeId; name: Pair; helps: Pair;
  /** Invites the first message. */
  invite: Pair;
  questions: Pair[];
  /** Offered after an answer. */
  followUps: Pair[];
  /** Public pages for visitors who would rather read. Catalog ids or buyer pages that exist in both languages. */
  pages: { path: string; label: Pair }[];
  /** Sent to the model. */
  approach: string;
}

export const modes: Mode[] = [
  {
    id: 'explore', name: ['Explore Jabady', 'Explorer Jabady'],
    helps: ['Who we are, what we do today and where we are heading.', 'Qui nous sommes, ce que nous faisons aujourd’hui et où nous allons.'],
    invite: ['What would you like to know about Jabady?', 'Que voulez-vous savoir sur Jabady ?'],
    questions: [
      ['What is Jabady Technology?', 'Qu’est-ce que Jabady Technology ?'],
      ['How do you work with clients?', 'Comment travaillez-vous avec vos clients ?'],
      ['Which of your ambitions are still long-term?', 'Lesquelles de vos ambitions restent à long terme ?'],
    ],
    followUps: [
      ['What of this can I use today?', 'Que puis-je utiliser dès aujourd’hui ?'],
      ['How could we collaborate?', 'Comment pourrions-nous collaborer ?'],
    ],
    pages: [{ path: 'ecosystem', label: ['Our eleven areas of work', 'Nos onze axes de travail'] }, { path: 'explore', label: ['Everything we publish', 'Tout ce que nous publions'] }],
    approach: 'Introduce Jabady as a technology ecosystem, not only a consultancy. Separate what is offered today, what is a prototype and what is a long-term ambition. Point to the pages worth reading next.',
  },
  {
    id: 'solve', name: ['Solve a business problem', 'Résoudre un problème métier'],
    helps: ['Start from the result you want, work out how to measure it and choose a sensible first step.', 'Partez du résultat visé, trouvez comment le mesurer et choisissez une première étape raisonnable.'],
    invite: ['What outcome are you trying to achieve?', 'Quel résultat cherchez-vous à obtenir ?'],
    questions: [
      ['We want to cut the time our team spends on paperwork.', 'Nous voulons réduire le temps passé sur l’administratif.'],
      ['Our equipment breaks down too often.', 'Nos équipements tombent trop souvent en panne.'],
      ['We lose track of stock between sites.', 'Nous perdons la trace du stock entre nos sites.'],
    ],
    followUps: [
      ['How would we measure whether it worked?', 'Comment mesurer si cela a fonctionné ?'],
      ['What could go wrong?', 'Quels sont les risques ?'],
      ['Turn this into a project brief', 'Faites-en un brief de projet'],
    ],
    pages: [{ path: 'industries', label: ['Problems by industry', 'Problèmes par secteur'] }, { path: 'offers', label: ['Starter offers', 'Offres de démarrage'] }],
    approach: 'Start from the outcome, not the software. Help the visitor state it as a measurable objective: the measure, today\'s baseline, the target and who owns the decision. Then cover constraints, alternatives including doing nothing or a non-AI fix, how it could be delivered (consulting, software, an agent, a managed service), what it depends on, the risks, and how to check it worked. Outcome-based commercial terms are something to discuss with the team, never an offer or a guarantee.',
  },
  {
    id: 'opportunities', name: ['Find technology opportunities', 'Repérer des opportunités technologiques'],
    helps: ['See where AI, automation, vision, data or secure infrastructure could help, and where they would not.', 'Voyez où l’IA, l’automatisation, la vision, les données ou une infrastructure sécurisée aideraient, et où elles n’aideraient pas.'],
    invite: ['What does your organization do, and where does time or money go?', 'Que fait votre organisation, et où passent le temps et l’argent ?'],
    questions: [
      ['Where could AI help a mid-sized logistics company?', 'Où l’IA aiderait-elle une entreprise de logistique de taille moyenne ?'],
      ['What are the options for secure, sovereign AI?', 'Quelles options pour une IA sécurisée et souveraine ?'],
      ['How do I assess our AI readiness?', 'Comment évaluer notre maturité IA ?'],
    ],
    followUps: [
      ['Compare these options in a table', 'Comparez ces options dans un tableau'],
      ['Which one should we test first?', 'Laquelle tester en premier ?'],
      ['What data would we need?', 'De quelles données aurions-nous besoin ?'],
    ],
    pages: [{ path: 'technologies', label: ['Technologies', 'Technologies'] }, { path: 'tools/maturity-assessment', label: ['Readiness assessment', 'Évaluation de maturité'] }, { path: 'tools/roi-calculator', label: ['Automation ROI calculator', 'Calculateur de ROI'] }],
    approach: 'Offer a short list of opportunities ranked by value and effort, using a table when comparing. For each, say whether it is an established Jabady capability, an experiment or a long-term interest. Name at least one place where AI is the wrong tool when that is true.',
  },
  {
    id: 'products', name: ['Discover products', 'Découvrir les produits'],
    helps: ['What each product is for, who it is for, and whether it is usable, a prototype or a proposal.', 'À quoi sert chaque produit, à qui il s’adresse, et s’il est utilisable, au stade de prototype ou de proposition.'],
    invite: ['Which product or need are you curious about?', 'Quel produit ou quel besoin vous intéresse ?'],
    questions: [
      ['What can I use today?', 'Que puis-je utiliser aujourd’hui ?'],
      ['What is Central Brain?', 'Qu’est-ce que Central Brain ?'],
      ['Compare Banyan, SocialFlow and FansOS', 'Comparez Banyan, SocialFlow et FansOS'],
    ],
    followUps: [
      ['Who is it for?', 'À qui cela s’adresse-t-il ?'],
      ['What still has to be proven?', 'Que reste-t-il à prouver ?'],
      ['How can I take part in a pilot?', 'Comment participer à un pilote ?'],
    ],
    pages: [{ path: 'products', label: ['All products and their status', 'Tous les produits et leur statut'] }, { path: 'products/central-brain', label: ['Central Brain', 'Central Brain'] }],
    approach: 'Lead with the maturity label of every product mentioned, then purpose, audience, the problem it addresses, limits and what is still unproven. Use a table to compare several. Point to the free tools when they help, and to the team for anything not yet available.',
  },
  {
    id: 'research', name: ['Research and innovation', 'Recherche et innovation'],
    helps: ['Our open questions, how we would test them, and how to take part.', 'Nos questions ouvertes, la façon de les tester et comment y participer.'],
    invite: ['Which research question interests you?', 'Quelle question de recherche vous intéresse ?'],
    questions: [
      ['What are you researching in Malagasy language AI?', 'Que cherchez-vous en IA pour le malgache ?'],
      ['How can a university work with you?', 'Comment une université peut-elle collaborer ?'],
      ['What does sovereign computing mean here?', 'Que signifie le calcul souverain ici ?'],
    ],
    followUps: [
      ['How would you test that?', 'Comment le tester ?'],
      ['What evidence is missing?', 'Quelles preuves manquent ?'],
      ['How could my team take part?', 'Comment mon équipe peut-elle participer ?'],
    ],
    pages: [{ path: 'research', label: ['Research questions', 'Questions de recherche'] }, { path: 'convergence', label: ['Problems that take two disciplines', 'Problèmes à deux disciplines'] }],
    approach: 'Focus on the question, the method, the baseline and the evidence still missing. Never present a research interest as a result, a laboratory or a product. Suggest what a collaborator could bring.',
  },
  {
    id: 'build', name: ['Build with Jabady', 'Construire avec Jabady'],
    helps: ['Turn an idea into a first version that is small enough to test.', 'Transformez une idée en une première version assez petite pour être testée.'],
    invite: ['What would you like to build, and for whom?', 'Que voulez-vous construire, et pour qui ?'],
    questions: [
      ['Help me evaluate a technology idea', 'Aidez-moi à évaluer une idée technologique'],
      ['How would you build an assistant on our documents?', 'Comment construire un assistant sur nos documents ?'],
      ['How can we become a partner?', 'Comment devenir partenaire ?'],
    ],
    followUps: [
      ['What would a first version include?', 'Que contiendrait une première version ?'],
      ['Sketch a preliminary architecture', 'Esquissez une architecture préliminaire'],
      ['Turn this into a project brief', 'Faites-en un brief de projet'],
    ],
    pages: [{ path: 'offers', label: ['Starter offers', 'Offres de démarrage'] }, { path: 'contact', label: ['Talk to the team', 'Parler à l’équipe'] }],
    approach: 'Guide the idea step by step: the problem and its users, feasibility, requirements, technology choices and trade-offs, the smallest useful version, then next steps. Answer technical points as a senior engineer. Say what is an assumption and what a person must validate, and offer a project brief when enough is known.',
  },
];

export const modeById = (id: ModeId) => modes.find((m) => m.id === id)!;
export const isMode = (id: unknown): id is ModeId => modeIds.includes(id as ModeId);
