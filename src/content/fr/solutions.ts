import type { Solution } from '../types';
import { solutions } from '../solutions';

/**
 * French text of the solution families. It must say exactly what
 * src/content/solutions.ts says: fr.test.ts compares the lists and the figures.
 * Change both files together.
 */
type SolutionText = Omit<Solution, 'slug' | 'icon' | 'engagement' | 'capabilities'>;

const text: Record<string, SolutionText> = {
  'enterprise-workflow-intelligence': {
    title: 'Processus d’entreprise intelligents',
    summary: 'Transformez des processus manuels et dispersés en flux orchestrés\u00a0: l’IA là où il faut du discernement, des personnes là où il faut un responsable.',
    problem:
      'Des processus essentiels comme les achats, l’intégration, la facturation ou les réclamations passent par l’e-mail, les tableurs et la ressaisie d’un système à l’autre. Le travail est lent, les erreurs sont découvertes tard et personne ne voit où une demande est bloquée.',
    impact: ['Du personnel qualifié passe son temps en tâches administratives', 'Les délais sont longs et imprévisibles', 'Les erreurs et les écarts de conformité apparaissent en aval', 'Toute hausse de volume exige des recrutements'],
    approach:
      'Nous cartographions le processus tel qu’il fonctionne vraiment, nous le simplifions, puis nous orchestrons les étapes restantes. Des règles déterministes traitent ce qui est prévisible. L’analyse de documents et les agents IA se chargent de la lecture et du tri. Des files de validation humaine traitent les décisions à risque.',
    architecture: [
      { layer: 'Réception', detail: 'E-mails, formulaires, API et documents convertis en événements structurés.' },
      { layer: 'Compréhension', detail: 'Extraction et classement des documents, avec un score de confiance.' },
      { layer: 'Orchestration', detail: 'Moteur de flux durable avec reprises, délais de service et piste d’audit.' },
      { layer: 'Décision', detail: 'Règles métier, recommandations de l’IA et files de validation humaine.' },
      { layer: 'Systèmes de référence', detail: 'Intégration à l’ERP, au CRM, à la finance et à la gestion des tickets.' },
      { layer: 'Observabilité', detail: 'Tableaux de bord des délais, du taux d’exception et du débit.' },
    ],
    components: ['Cartographie ou exploration du processus de départ', 'Moteur de flux', 'Service d’analyse de documents', 'Console des exceptions et validations', 'Connecteurs d’intégration', 'Tableau de bord opérationnel'],
    implementation: [
      { phase: 'Évaluer', detail: 'Mesurer le processus de départ\u00a0: volumes, délais, types d’erreurs, systèmes.' },
      { phase: 'Piloter', detail: 'Automatiser de bout en bout un parcours à fort volume, avec des mesures en place.' },
      { phase: 'Étendre', detail: 'Ajouter des variantes, des exceptions et d’autres intégrations.' },
      { phase: 'Exploiter', detail: 'Surveiller, ajuster les seuils, puis transférer l’exploitation ou l’assurer.' },
    ],
    outcomes: ['Durée totale du processus', 'Interventions manuelles par dossier', 'Taux d’exceptions et d’erreurs', 'Coût par transaction', 'Respect des délais de service'],
  },
  'customer-experience-intelligence': {
    title: 'Expérience client intelligente',
    summary: 'Des systèmes de conversation et d’analyse qui règlent vite les demandes courantes et donnent aux équipes tout le contexte pour les autres.',
    problem:
      'Les clients attendent des réponses qui existent déjà dans les procédures et les systèmes. Les équipes d’assistance répètent les mêmes réponses, le contexte se perd d’un canal à l’autre, et les dirigeants savent mal pourquoi les clients les contactent.',
    impact: ['Des réponses lentes et incohérentes', 'Des coûts d’assistance qui augmentent au même rythme que le volume', 'Une vision limitée des motifs de contact', 'De mauvais relais entre les canaux et les équipes'],
    approach:
      'Nous construisons des assistants reliés à vos connaissances et à vos systèmes. Ils répondent uniquement à partir de sources approuvées et transmettent la demande avec tout son contexte. L’analyse des conversations montre ensuite ce qu’il faut corriger en amont.',
    architecture: [
      { layer: 'Canaux', detail: 'Points d’entrée par chat web, messagerie, e-mail et voix.' },
      { layer: 'Ancrage', detail: 'Recherche dans les connaissances approuvées, filtrée selon les droits.' },
      { layer: 'Actions', detail: 'Appels sécurisés aux systèmes de commande, de compte ou de tickets.' },
      { layer: 'Garde-fous', detail: 'Contrôle des règles, protection des données personnelles et transfert selon le niveau de confiance.' },
      { layer: 'Relais', detail: 'Intégration au poste du conseiller, avec transcription et résumé.' },
      { layer: 'Analyse', detail: 'Suivi des intentions, des résolutions et du ressenti.' },
    ],
    components: ['Chaîne d’intégration des connaissances', 'Service de recherche et de réponse', 'Couche d’outils et d’actions', 'Suite d’évaluation', 'Transfert vers un conseiller', 'Analyse des conversations'],
    implementation: [
      { phase: 'Évaluer', detail: 'Analyser l’historique des contacts et repérer les demandes auxquelles on peut répondre.' },
      { phase: 'Construire', detail: 'Un assistant ancré dans vos sources pour un nombre limité de demandes, avec évaluation.' },
      { phase: 'Lancer', detail: 'Déploiement contrôlé, avec relecture humaine des réponses peu sûres.' },
      { phase: 'Améliorer', detail: 'Élargir les demandes traitées selon la qualité mesurée et l’analyse des échecs.' },
    ],
    outcomes: ['Délai de première réponse', 'Résolution sans transfert', 'Exactitude des réponses sur un jeu d’évaluation', 'Coût par contact', 'Satisfaction des clients'],
  },
  'enterprise-data-knowledge-intelligence': {
    title: 'Données et connaissances d’entreprise',
    summary: 'Un socle gouverné qui rend les données et les connaissances de l’entreprise trouvables, explicables et utilisables par les personnes et par l’IA.',
    problem:
      'L’information est répartie entre des partages de fichiers, des wikis, des outils de tickets et des bases de données. Les employés ne trouvent pas de réponse qui fasse autorité, et les projets d’IA s’enlisent parce que les données sont incohérentes ou inaccessibles.',
    impact: ['Du temps perdu à chercher et à recréer des connaissances', 'Des réponses et des décisions incohérentes', 'Des pilotes d’IA bloqués par l’accès aux données', 'Un risque de conformité lié aux copies non maîtrisées'],
    approach:
      'Nous construisons une couche de connaissances et de données avec des responsables clairs, un contrôle des accès et une traçabilité. La recherche et les assistants qui s’appuient dessus citent leurs sources, pour que les réponses puissent être vérifiées.',
    architecture: [
      { layer: 'Sources', detail: 'Connecteurs vers les documents, les wikis, les tickets et les bases de données.' },
      { layer: 'Traitement', detail: 'Analyse, découpage, enrichissement des métadonnées et dédoublonnage.' },
      { layer: 'Stockage', detail: 'Entrepôt pour les données structurées, index vectoriel pour la recherche par le sens.' },
      { layer: 'Contrôle des accès', detail: 'Les droits des sources sont appliqués à chaque requête.' },
      { layer: 'Interfaces', detail: 'Recherche, assistant et API pour les applications en aval.' },
      { layer: 'Gouvernance', detail: 'Traçabilité, suivi de la fraîcheur et audit des usages.' },
    ],
    components: ['Connecteurs de sources', 'Chaîne d’intégration et d’enrichissement', 'Index vectoriel et par mots-clés', 'API de recherche respectant les droits', 'Interface de l’assistant', 'Tableau de bord de gouvernance'],
    implementation: [
      { phase: 'Évaluer', detail: 'Recenser les sources, leurs responsables, leur sensibilité et les questions les plus utiles.' },
      { phase: 'Poser le socle', detail: 'Intégrer les sources prioritaires avec leurs droits et une évaluation.' },
      { phase: 'Ouvrir l’accès', detail: 'Lancer la recherche et l’assistant auprès d’un groupe pilote.' },
      { phase: 'Élargir', detail: 'Ajouter des sources, des équipes et des intégrations en aval.' },
    ],
    outcomes: ['Temps nécessaire pour trouver une information qui fait autorité', 'Fidélité des réponses et taux de citation', 'Part des sources de connaissances gouvernées', 'Adoption par les équipes visées'],
  },
  'enterprise-systems-modernization': {
    title: 'Modernisation des systèmes d’entreprise',
    summary: 'Une modernisation progressive des plateformes et des intégrations anciennes, sans arrêter l’activité.',
    problem:
      'Les opérations essentielles dépendent d’applications vieillissantes et d’intégrations point à point fragiles. Chaque changement est risqué, le savoir repose sur quelques personnes, et les nouveaux projets, comme l’IA, ne peuvent pas accéder aux données nécessaires.',
    impact: ['Des changements lents et coûteux', 'Un risque pour l’exploitation et la sécurité', 'Une dépendance à quelques personnes clés', 'Des données enfermées dans d’anciens systèmes'],
    approach:
      'Nous documentons l’existant et définissons une architecture cible. Ensuite, nous modernisons pas à pas\u00a0: d’abord des API autour des anciens systèmes, puis le remplacement progressif des composants qui limitent le plus l’activité.',
    architecture: [
      { layer: 'État des lieux', detail: 'Carte des applications, des intégrations et des données.' },
      { layer: 'Couche d’API', detail: 'Interfaces stables autour des fonctions existantes.' },
      { layer: 'Intégration', detail: 'Intégration par événements ou gérée, à la place des liens point à point.' },
      { layer: 'Nouveaux services', detail: 'Des composants modernes remplacent peu à peu les anciens modules.' },
      { layer: 'Plateforme', detail: 'Hébergement cloud ou hybride, CI/CD et observabilité.' },
      { layer: 'Sécurité', detail: 'Identités, gestion des secrets et journaux d’audit.' },
    ],
    components: ['Évaluation de l’architecture', 'Architecture cible et feuille de route', 'Passerelle d’API et couche d’intégration', 'Services migrés', 'CI/CD et observabilité'],
    implementation: [
      { phase: 'Évaluer', detail: 'Cartographie de l’existant, analyse des risques et priorités.' },
      { phase: 'Stabiliser', detail: 'API, surveillance et tests autour des parcours critiques existants.' },
      { phase: 'Migrer', detail: 'Remplacer un par un les composants les plus contraignants.' },
      { phase: 'Retirer', detail: 'Arrêter les anciens composants une fois le trafic déplacé.' },
    ],
    outcomes: ['Délai de mise en œuvre d’un changement', 'Fréquence des incidents', 'Taux d’échec des intégrations', 'Coût des infrastructures et des licences', 'Part des données accessibles par API'],
  },
  'revenue-operations-intelligence': {
    title: 'Pilotage intelligent des revenus',
    summary: 'Des données reliées sur les prospects, les ventes et les clients, avec une automatisation et des prévisions fiables pour les ventes et la finance.',
    problem:
      'Les prospects arrivent par de nombreux canaux et certains se perdent. Les données du CRM sont incomplètes, le suivi dépend de chacun, et les prévisions de revenus sont négociées plutôt que calculées.',
    impact: ['Des prospects perdus ou relancés trop tard', 'Des données commerciales peu fiables', 'Des prévisions déconnectées de la réalité', 'Du temps de vente consacré à l’administratif'],
    approach:
      'Nous unifions la collecte, l’enrichissement et l’affectation dans le CRM. Nous automatisons les relances et l’entretien des données, puis nous ajoutons des modèles de notation et de prévision dont les hypothèses sont visibles par ceux qui les utilisent.',
    architecture: [
      { layer: 'Collecte', detail: 'Formulaires, messageries, événements et partenaires réunis en une seule entrée.' },
      { layer: 'Enrichissement', detail: 'Dédoublonnage, validation et ajout d’informations sur l’entreprise.' },
      { layer: 'Affectation', detail: 'Règles et notation pour attribuer et classer par priorité.' },
      { layer: 'Suivi', detail: 'Séquences automatisées et création de tâches dans le CRM.' },
      { layer: 'Analyse', detail: 'Indicateurs de santé, de conversion et de vitesse des ventes.' },
      { layer: 'Prévision', detail: 'Prévision probabiliste des revenus, avec des facteurs explicables.' },
    ],
    components: ['Point d’entrée unique', 'Intégration au CRM et entretien automatisé des données', 'Modèle de notation des prospects', 'Tableau de bord des ventes', 'Modèle de prévision'],
    implementation: [
      { phase: 'Évaluer', detail: 'Examiner les canaux, la qualité des données du CRM et la méthode de prévision actuelle.' },
      { phase: 'Relier', detail: 'Unifier la collecte et l’affectation\u00a0; corriger les données.' },
      { phase: 'Automatiser', detail: 'Automatiser les relances et les tâches administratives.' },
      { phase: 'Prévoir', detail: 'Notation et prévision, dès que la qualité des données le permet.' },
    ],
    outcomes: ['Délai de première réponse', 'Conversion des prospects en opportunités', 'Complétude des données du CRM', 'Erreur de prévision', 'Temps consacré à la vente'],
  },
  'predictive-decision-intelligence': {
    title: 'Prévision et aide à la décision',
    summary: 'Des modèles de prévision, de risque et de maintenance reliés aux décisions qu’ils doivent améliorer.',
    problem:
      'Les organisations collectent des données d’exploitation mais décident encore après coup. Les ruptures de stock, les pannes, les pertes de crédit ou les variations de la demande sont découvertes une fois survenues, quand les options sont rares et coûteuses.',
    impact: ['Une exploitation en réaction, dans l’urgence', 'Des stocks excessifs ou des pénuries', 'Des arrêts non planifiés', 'Des risques découverts trop tard'],
    approach:
      'Nous partons de la décision, pas du modèle. Quelle action change si une prévision est disponible, et combien vaut le délai gagné\u00a0? Nous construisons ensuite des modèles validés, des seuils de décision et les interfaces qui présentent les prévisions aux personnes qui agissent.',
    architecture: [
      { layer: 'Données', detail: 'Historique d’exploitation, de capteurs ou de transactions, à la qualité vérifiée.' },
      { layer: 'Variables', detail: 'Préparation reproductible des variables, commune à l’entraînement et à l’usage.' },
      { layer: 'Modèles', detail: 'Modèles de prévision, de classement ou d’anomalie, testés sur l’historique.' },
      { layer: 'Couche de décision', detail: 'Seuils, coût de l’erreur et actions recommandées.' },
      { layer: 'Interfaces', detail: 'Alertes, tableaux de bord ou intégration aux outils de planification.' },
      { layer: 'Surveillance', detail: 'Suivi des dérives, de l’exactitude et des résultats.' },
    ],
    components: ['Évaluation de l’état des données', 'Chaîne de préparation des variables', 'Modèles validés', 'Règles de décision et alertes', 'Surveillance et réentraînement'],
    implementation: [
      { phase: 'Évaluer', detail: 'Définir la décision, les données disponibles et la valeur du délai gagné.' },
      { phase: 'Prototyper', detail: 'Tester les modèles sur l’historique, face à une référence simple.' },
      { phase: 'Piloter', detail: 'Faire tourner le modèle en parallèle des décisions actuelles, sans agir sur elles.' },
      { phase: 'Exploiter', detail: 'Intégrer aux opérations, avec surveillance et réentraînement.' },
    ],
    outcomes: ['Exactitude des prévisions face à la référence', 'Arrêts non planifiés', 'Niveaux de stock et taux de service', 'Délai d’anticipation des alertes', 'Usage réel dans les décisions'],
  },
};

export const solutionsFr: Solution[] = solutions.map((s) => ({ ...s, ...text[s.slug] }));

/** Text of the engagement cards shown on solution pages. The pages they open are still in English. */
export const engagementsFr: Record<string, { title: string; audience: string }> = {
  'ai-enterprise-transformation': {
    title: 'IA et transformation de l’entreprise',
    audience: 'Dirigeants et responsables de la transformation qui décident où l’IA et la modernisation doivent d’abord créer de la valeur.',
  },
  'enterprise-ai-systems': {
    title: 'Systèmes d’IA d’entreprise',
    audience: 'Organisations prêtes à mettre en production des assistants IA, des agents ou des flux intelligents.',
  },
  'data-industrial-intelligence': {
    title: 'Données et intelligence industrielle',
    audience: 'Responsables des opérations, des données et de l’ingénierie qui ont besoin de données fiables, d’analyses ou de modèles prédictifs.',
  },
};

export const engagementModelsFr: Record<string, string> = {
  'Strategic assessment': 'Évaluation stratégique',
  'Architecture & technical advisory': 'Conseil technique et architecture',
  'Proof of concept': 'Preuve de concept',
  'MVP development': 'Développement d’un MVP',
  'Production implementation': 'Mise en production',
};

/** Link labels only. The pages they open are still in English. */
export const capabilityTitlesFr: Record<string, string> = {
  'enterprise-ai-engineering': 'Ingénierie de l’IA d’entreprise',
  'data-intelligence-engineering': 'Ingénierie des données et de l’analyse',
  'enterprise-software-integration': 'Logiciels d’entreprise et intégration',
  'intelligent-automation': 'Automatisation intelligente',
  'ai-infrastructure-operations': 'Infrastructure et exploitation de l’IA',
  'applied-industrial-intelligence': 'Intelligence appliquée et industrielle',
};
