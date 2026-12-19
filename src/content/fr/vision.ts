import { beliefs, conditions, horizons, longRangeVision, reach } from '../vision';

/**
 * French text of the positioning and vision. It must claim exactly what src/content/vision.ts and
 * src/config/site.ts claim: fr.test.ts compares the lists and the figures. Change both files together.
 */
export const siteFr = {
  tagline: 'Concevoir demain.',
  valueProposition:
    'Nous construisons des systèmes d’IA, de données et de logiciel pour les organisations de terrain, conçus pour les conditions réelles\u00a0: connexions coupées, données incomplètes, plusieurs langues et budgets serrés.',
  narrative:
    'Chaque mission commence par une offre à périmètre fixe et une sortie possible tôt, pour que vous jugiez sur vos propres données avant de vous engager dans un développement.',
  description:
    'Jabady Technology est une entreprise d’ingénierie et de recherche de Madagascar. Elle crée des systèmes d’IA, de données et de logiciel pour les conditions réelles.',
};

export const purposeFr =
  'Mettre les technologies avancées au service des personnes et des lieux qu’elles oublient d’habitude\u00a0: avec des connexions instables, dans des langues peu prises en charge, avec des budgets modestes, et sous le contrôle de ceux qui en dépendent.';

export const visionFr =
  'Un monde où le savoir de chaque pays peut devenir une technologie utilisée dans tous les pays. Nous voulons que Madagascar soit un lieu où cette technologie s’invente, et pas seulement un lieu où elle arrive.';

const conditionText = [
  ['La connexion se coupe', 'Nous décidons de ce qui doit continuer à fonctionner hors ligne avant de choisir où le système sera installé.', 'Informatique privée et locale'],
  ['Les dossiers sont incomplets', 'Nous examinons d’abord vos données, et nous vous disons si elles ne suffisent pas pour le système envisagé.', 'Comment commence un pilote'],
  ['Les équipes travaillent en plusieurs langues', 'Nous testons avec les mots que les gens emploient vraiment, pas seulement avec un anglais impeccable.', 'Technologies linguistiques'],
  ['Chaque dépense doit se justifier', 'Un premier projet a un périmètre fixe et un point où vous pouvez arrêter.', 'Offres de démarrage'],
];
export const conditionsFr = conditions.map((c, i) => ({
  title: conditionText[i][0], text: conditionText[i][1], link: { label: conditionText[i][2], path: c.link.path },
}));

export const positioningFr = {
  forWho:
    'Les organisations dont les résultats dépendent de leurs opérations\u00a0: entreprises aux processus complexes et sites industriels où les arrêts, la qualité et la visibilité font la performance.',
  whatWeAre:
    'Le partenaire d’ingénierie qui construit des systèmes d’IA, de données et de logiciel pour les conditions réelles, de la mesure d’un capteur ou de la fiche d’un ERP jusqu’à la décision qu’une personne en tire.',
  unlike:
    'Les cabinets qui s’arrêtent à la présentation stratégique, et les produits conçus pour des connexions parfaites, des données propres et une seule langue.',
  because:
    'Nous partons de vos contraintes, testons sur vos propres données avec une sortie à chaque étape, concevons le système entier, et vous laissons capables de l’inspecter, de l’exploiter et de le déplacer.',
};

const beliefText = [
  ['Les contraintes sont le cahier des charges', 'Connexion faible, données rares, langues peu dotées et budgets serrés\u00a0: c’est là que l’IA générique échoue et que l’ingénierie compte le plus. Nous concevons d’abord pour ces situations.'],
  ['Les décisions d’abord', 'La valeur vient de meilleures décisions, pas d’un modèle ou d’une plateforme. Nous mesurons la décision qu’un système améliore, pas la technologie qu’il emploie.'],
  ['Le terrain avant la démonstration', 'Un système compte quand il fonctionne en production, avec de vrais droits d’accès, de vraies données et de vrais utilisateurs. Une démonstration convaincante n’est que le début du travail.'],
  ['Des preuves avant de passer à l’échelle', 'Chaque mission comporte un moment où elle peut s’arrêter. Nous préférons finir un projet tôt plutôt que d’en construire un qui ne sera pas rentable.'],
  ['Posséder ce qui se répète', 'Quand nous résolvons deux fois le même problème, la solution devient un composant réutilisable, puis un produit. Les clients reçoivent des éléments éprouvés\u00a0; l’entreprise construit une propriété intellectuelle durable.'],
  ['L’honnêteté par défaut', 'De vrais statuts, pas de clients inventés, pas de chiffres promis. La confiance s’accumule plus vite que n’importe quelle promesse commerciale.'],
];
export const beliefsFr = beliefs.map((_, i) => ({ title: beliefText[i][0], text: beliefText[i][1] }));

export const antiGoalsFr = [
  { title: 'Pas un loueur d’ingénieurs', text: 'Nous ne louons pas des ingénieurs à l’heure sans répondre du résultat.' },
  { title: 'Pas un suiveur de modes', text: 'Nous n’entrons dans un domaine de pointe que si une demande réelle et une expérience de réalisation le justifient.' },
  { title: 'Pas une boîte noire', text: 'Les clients peuvent inspecter, exploiter et posséder ce que nous construisons pour eux.' },
  { title: 'Pas plus vite que les preuves', text: 'L’entreprise grandit au rythme que justifient des clients payants et des systèmes qui fonctionnent.' },
];

const horizonText = [
  ['Années 0–2', 'Fondations d’ingénierie', 'Résoudre des problèmes opérationnels coûteux pour des entreprises et des sites industriels, en commençant par des offres à périmètre fixe. Construire des éléments communs, comme le Concierge Jabady et Central Brain, que de futurs produits pourront réutiliser.', 'Chaque offre de démarrage réalisée pour plusieurs clients avec des résultats vérifiables, et les mêmes composants reconstruits plus d’une fois.'],
  ['Années 2–5', 'Produits adjacents', 'Tester la demande pour des produits de logiciel financier, de sécurité, de confiance numérique et d’analyse géospatiale. Comparer les jumeaux numériques industriels à des outils de décision plus simples avant de les financer.', 'Des produits avec des clients payants qui ne sont pas venus par une mission de service.'],
  ['Années 5–10', 'Technologies de rupture et entreprises', 'Développer des logiciels de robotique, de l’intelligence embarquée, du calcul scientifique et de la bio-informatique avec des partenaires spécialisés. Une nouvelle entreprise exige une demande répétée et un financement indépendant.', 'Une plateforme ou une entreprise qui vit de ses propres revenus, avec sa propre équipe.'],
  ['Années 10–14 et au-delà', 'Recherche de pointe', 'Explorer le calcul quantique, la biologie computationnelle et la conception conjointe de matériel si des partenariats de recherche et des références reproductibles justifient l’investissement.', 'Une réplication indépendante, une gouvernance de la recherche, des capitaux patients et une équipe qualifiée.'],
  ['2040 et au-delà', 'Un réseau technologique mondial ancré à Madagascar', 'Relier une recherche ancrée localement, des infrastructures interopérables et des entreprises validées de façon indépendante. Soutenir les équipes qui transforment le savoir de Madagascar et des régions partenaires en technologies adoptées au-delà des frontières. C’est une ambition à long terme, pas une prévision ni une présence actuelle.', 'Des partenariats durables de recherche et d’éducation, une valeur partagée localement, une création d’entreprises reproductible et des clients internationaux aux résultats vérifiés de façon indépendante.'],
];
export const horizonsFr = horizons.map((h, i) => ({
  phase: h.phase, timeframe: horizonText[i][0], title: horizonText[i][1], text: horizonText[i][2], gate: horizonText[i][3], current: h.current,
}));

const foundationText = [
  ['Les personnes et le savoir', 'Développer les compétences en ingénierie et en recherche par une formation pratique, des outils ouverts et des partenariats avec les communautés, les universités et les entreprises malgaches.'],
  ['Des fondations communes', 'Construire des bases réutilisables et sûres de calcul, de langue, de données et d’évaluation, pour que des produits indépendants fonctionnent ensemble.'],
  ['Des systèmes de terrain', 'Relier logiciel, intelligence et opérations physiques dans l’énergie, l’agriculture, l’industrie, la finance, la santé, la mobilité et le travail scientifique.'],
  ['Des entreprises indépendantes', 'Laisser les équipes dont le produit est validé devenir des entreprises spécialisées, avec une propriété claire, une économie viable et des interfaces ouvertes.'],
];
export const longRangeVisionFr = {
  horizon: longRangeVision.horizon,
  statement: 'Un réseau d’ingénierie, de recherche et d’entreprises ancré à Madagascar, capable de transformer un savoir local en technologies utilisées dans le monde entier.',
  foundations: longRangeVision.foundations.map((_, i) => ({ title: foundationText[i][0], text: foundationText[i][1] })),
  principles: [
    'Créer avec des partenaires locaux et partager le mérite, la valeur et les décisions.',
    'Utiliser des normes mondiales et des interfaces portables, pour que les clients puissent intégrer et partir.',
    'Ajuster l’autonomie des systèmes aux preuves, au consentement et aux conséquences d’une erreur.',
    'Investir dans de nouvelles disciplines quand les talents, la demande, les partenaires et les financements sont réunis.',
  ],
};

const reachText = [
  ['Opérations d’entreprise', 'Systèmes de processus, de documents et de connaissances, en commençant par les offres de démarrage.', 'Une couche d’intelligence pour les services administratifs\u00a0: produits pour les documents, les connaissances et les décisions.'],
  ['Industrie et infrastructures', 'Pilotes sur l’état des équipements, fondations de données et visibilité opérationnelle.', 'Des plateformes pour mines, usines, ports et logistique, qui fonctionnent sur site.'],
  ['Énergie et climat', 'Prévision et suivi des équipements, dans le prolongement du travail industriel.', 'De l’intelligence pour les réseaux, le stockage et la mesure des émissions.'],
  ['Santé et éducation', 'Processus administratifs et accès aux connaissances, avec une protection stricte de la vie privée.', 'Des plateformes d’administration de la santé et d’apprentissage adaptées aux milieux à faibles ressources.'],
  ['Finance', 'Explorer l’examen de documents et les logiciels de risque. Aucun service financier n’est proposé.', 'Des produits de conformité et de risque pour les institutions réglementées de taille moyenne.'],
  ['Technologies linguistiques', 'Une direction de recherche de nos Labs.', 'Des systèmes de parole et de texte pour les langues mal servies par les grands modèles, comme fondation de tous les autres domaines.'],
  ['Systèmes physiques', 'La robotique et l’électronique embarquée sont des directions de recherche\u00a0; l’IA de périphérie prolonge le travail actuel.', 'Des entreprises qui intègrent l’intelligence aux machines, appareils et robots travaillant aux côtés des personnes.'],
];
export const reachFr = reach.map((_, i) => ({ domain: reachText[i][0], now: reachText[i][1], later: reachText[i][2] }));
