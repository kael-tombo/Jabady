import type { CapabilityDomain } from '../types';
import { capabilities } from '../capabilities';

/**
 * French text of the capability domains. It must say exactly what
 * src/content/capabilities.ts says: fr.test.ts compares the lists and the
 * figures. Change both files together.
 */
type CapabilityText = Pick<CapabilityDomain, 'title' | 'summary' | 'description' | 'disciplines' | 'problems' | 'deliverables' | 'stack'>;

const text: Record<string, CapabilityText> = {
  'enterprise-ai-engineering': {
    title: 'Ingénierie de l’IA d’entreprise',
    summary: 'Modèles de langage, recherche documentaire, agents et évaluation, conçus comme de vrais systèmes de production.',
    description:
      'Nous construisons des systèmes d’IA qui fonctionnent avec les vraies contraintes de l’entreprise\u00a0: contrôle des accès, auditabilité, latence, coût et réponses vérifiables. Le modèle n’est qu’un composant. L’essentiel du travail porte sur la recherche, l’orchestration, l’évaluation et les garde-fous.',
    disciplines: [
      { name: 'Grands modèles de langage', detail: 'Choix du modèle, stratégie d’instructions, ajustement quand il se justifie, maîtrise des coûts et de la latence.' },
      { name: 'Génération augmentée par la recherche (RAG)', detail: 'Recherche hybride, reclassement, respect des droits d’accès et citations obligatoires sur vos propres connaissances.' },
      { name: 'Agents IA et flux agentiques', detail: 'Des agents qui utilisent des outils, avec une autonomie limitée, des validations humaines et un journal complet des actions.' },
      { name: 'IA conversationnelle', detail: 'Des assistants pour les clients et les employés, capables de suivre un échange et de passer le relais à une personne.' },
      { name: 'Intelligence vocale', detail: 'Transcription de la parole, synthèse vocale et analyse des appels.' },
      { name: 'Traitement du langage naturel', detail: 'Classement, extraction, résumé et recherche par le sens dans des textes non structurés.' },
      { name: 'Vision par ordinateur', detail: 'Modèles de lecture de documents, d’inspection et de reconnaissance visuelle.' },
      { name: 'Évaluation et garde-fous de l’IA', detail: 'Jeux de référence, tests de non-régression, mesures de fidélité, filtrage des entrées et des sorties, tests d’attaque.' },
    ],
    problems: [
      'Les connaissances sont enfermées dans des documents, des tickets et des boîtes mail où personne ne trouve rien.',
      'Les pilotes d’IA ont impressionné en démonstration, mais personne ne leur fait confiance en production.',
      'Les équipes utilisent des outils d’IA publics sans règles sur les données ni sur la qualité.',
    ],
    deliverables: [
      'Services RAG ou agents en production, avec une suite d’évaluation',
      'Conception des garde-fous et du contrôle des accès',
      'Tableaux de bord de la qualité, des coûts et de la latence',
      'Procédures d’exploitation et documentation de transfert',
    ],
    stack: ['OpenAI / Anthropic / modèles à poids ouverts', 'pgvector, Qdrant, Weaviate', 'Python, TypeScript', 'LangGraph ou orchestration sur mesure', 'Évaluation de type Ragas'],
  },
  'data-intelligence-engineering': {
    title: 'Ingénierie des données et de l’analyse',
    summary: 'Des données fiables, des analyses et des modèles qui servent de vraies décisions.',
    description:
      'La plupart des problèmes d’IA sont en réalité des problèmes de données. Nous concevons les flux, les entrepôts, les couches sémantiques et les modèles qui transforment les données d’exploitation en indicateurs et en prévisions auxquels les dirigeants peuvent se fier.',
    disciplines: [
      { name: 'Ingénierie des données', detail: 'Collecte, modélisation et contrôles de qualité dans les systèmes opérationnels.' },
      { name: 'Flux de données', detail: 'Flux par lots ou en continu, avec traçabilité, tests et alertes.' },
      { name: 'Entrepôts de données', detail: 'Architecture d’entrepôt cloud ou de lakehouse à la taille du problème.' },
      { name: 'Informatique décisionnelle', detail: 'Des indicateurs gouvernés et des tableaux de bord réellement utilisés.' },
      { name: 'Apprentissage automatique', detail: 'Modèles supervisés et non supervisés, aux hypothèses documentées.' },
      { name: 'Analyse prédictive', detail: 'Prévision, notation du risque et détection d’anomalies, avec des intervalles de confiance explicites.' },
      { name: 'Aide à la décision', detail: 'Relier les prévisions aux décisions, aux seuils et aux actions.' },
    ],
    problems: [
      'Chaque service annonce un chiffre différent pour le même indicateur.',
      'Produire un rapport demande des jours de travail manuel dans des tableurs.',
      'Les prévisions reposent sur l’intuition plutôt que sur les données.',
    ],
    deliverables: ['Architecture des données et modèle cible', 'Flux testés et entrepôt gouverné', 'Définitions des indicateurs et tableaux de bord', 'Modèles prédictifs avec surveillance'],
    stack: ['PostgreSQL, BigQuery, Snowflake', 'dbt', 'Airflow / Dagster', 'Python (pandas, scikit-learn)', 'Metabase, Power BI, Superset'],
  },
  'enterprise-software-integration': {
    title: 'Logiciels d’entreprise et intégration',
    summary: 'Des logiciels sur mesure, des API et des intégrations qui relient l’entreprise.',
    description:
      'Les systèmes intelligents ont besoin de logiciels fiables autour d’eux. Nous concevons et construisons des applications, des API et des intégrations qui relient des systèmes dispersés, et nous modernisons les plateformes anciennes sans arrêter l’activité.',
    disciplines: [
      { name: 'Logiciels sur mesure', detail: 'Applications web et outils internes construits pour durer.' },
      { name: 'Applications d’entreprise', detail: 'Systèmes auditables, avec des accès par rôle, pour les opérations essentielles.' },
      { name: 'Conception d’API', detail: 'Des API versionnées, documentées et sécurisées.' },
      { name: 'Intégration ERP et CRM', detail: 'Une synchronisation fiable entre les principales plateformes de l’entreprise.' },
      { name: 'Modernisation de l’existant', detail: 'Une migration progressive qui réduit le risque au lieu de tout réécrire.' },
      { name: 'Développement SaaS', detail: 'Des produits multi-clients avec une facturation, une gestion des identités et une observabilité solides.' },
      { name: 'Architecture d’entreprise', detail: 'L’architecture cible et la feuille de route pour l’atteindre.' },
    ],
    problems: [
      'Des données critiques sont ressaisies entre des systèmes qui ne communiquent pas.',
      'Une plateforme ancienne bloque chaque nouveau projet.',
      'Les logiciels du marché ne conviennent pas à un processus essentiel.',
    ],
    deliverables: ['Registre des décisions d’architecture', 'Applications et API en production', 'Couche d’intégration avec surveillance', 'Tests automatisés et CI/CD'],
    stack: ['TypeScript, Next.js, Node.js', 'Python, FastAPI', 'PostgreSQL', 'REST, GraphQL, webhooks, files d’événements'],
  },
  'intelligent-automation': {
    title: 'Automatisation intelligente',
    summary: 'Orchestration des flux et agents IA, avec des personnes qui gardent le contrôle.',
    description:
      'L’automatisation doit supprimer le travail répétitif sans masquer les décisions. Nous combinons des flux déterministes, l’analyse de documents et des agents IA. Une validation humaine intervient partout où un jugement comporte un risque.',
    disciplines: [
      { name: 'Automatisation des processus', detail: 'Cartographier, simplifier, puis automatiser les étapes qui restent.' },
      { name: 'Orchestration des flux', detail: 'Des flux durables avec reprises, gestion des erreurs et piste d’audit.' },
      { name: 'Automatisation agentique', detail: 'Des agents IA pour les tâches qui demandent de lire, de juger et d’utiliser des outils.' },
      { name: 'Analyse de documents', detail: 'Extraction et vérification des données de factures, de formulaires et de contrats.' },
      { name: 'Optimisation des processus', detail: 'Mesure des délais et des goulots d’étranglement avant et après l’automatisation.' },
      { name: 'Automatisation des intégrations', detail: 'Intégration par événements entre les services SaaS et les systèmes internes.' },
    ],
    problems: [
      'Des personnes qualifiées passent leur semaine à copier des données et à relancer des validations.',
      'Des automatisations improvisées échouent sans prévenir.',
      'Les processus riches en documents ne suivent pas la hausse des volumes.',
    ],
    deliverables: ['État initial du processus et carte d’automatisation', 'Flux orchestrés avec surveillance', 'Files d’exceptions et de validations', 'Mesure des performances avant et après'],
    stack: ['n8n, Temporal, orchestration sur mesure', 'IA documentaire / OCR', 'Agents LLM avec appel d’outils', 'Webhooks et files de messages'],
  },
  'ai-infrastructure-operations': {
    title: 'Infrastructure et exploitation de l’IA',
    summary: 'Le cloud, le déploiement et la gouvernance qui maintiennent les systèmes intelligents en service.',
    description:
      'Un modèle dans un notebook n’est pas un système. Nous concevons l’infrastructure, les chaînes de livraison, l’observabilité et les contrôles de gouvernance qui permettent aux systèmes d’IA et de données de fonctionner de façon sûre, économique et responsable.',
    disciplines: [
      { name: 'Architecture cloud', detail: 'Une architecture sécurisée et attentive aux coûts, chez les grands fournisseurs cloud ou sur site.' },
      { name: 'Infrastructure d’IA', detail: 'Service d’inférence, usage des GPU et planification des capacités quand c’est nécessaire.' },
      { name: 'MLOps et LLMOps', detail: 'Gestion des versions, seuils d’évaluation, déploiement et suivi des dérives.' },
      { name: 'DevOps', detail: 'Infrastructure sous forme de code, CI/CD et gestion des environnements.' },
      { name: 'Déploiement de modèles', detail: 'Stratégies de mise en service avec retour arrière et test en parallèle.' },
      { name: 'Observabilité', detail: 'Journaux, métriques, traces et suivi de la qualité et des coûts de l’IA.' },
      { name: 'Sécurité et gouvernance de l’IA', detail: 'Analyse des menaces, contrôle des accès, politiques internes et alignement réglementaire.' },
    ],
    problems: [
      'Personne ne sait ce que coûtent les systèmes d’IA ni comment ils se comportent en production.',
      'Les mises en production sont manuelles et risquées.',
      'La direction ne peut pas répondre aux questions de base sur la gouvernance de l’IA.',
    ],
    deliverables: ['Architecture de référence', 'Infrastructure sous forme de code et chaînes de livraison', 'Surveillance et alertes', 'Cadre de gouvernance de l’IA et inventaire des modèles'],
    stack: ['AWS, Azure, GCP', 'Docker, Kubernetes', 'Terraform', 'OpenTelemetry, Grafana', 'MLflow'],
  },
  'applied-industrial-intelligence': {
    title: 'Intelligence appliquée et industrielle',
    summary: 'L’intelligence au service des opérations physiques\u00a0: équipements, sites, flux et qualité.',
    description:
      'Les opérations industrielles produisent des signaux riches, mais peu de décisions s’appuient dessus. Nous relions les capteurs, les caméras et les systèmes d’exploitation des sites, puis nous construisons les modèles et les interfaces qui rendent les équipements et les processus observables et prévisibles.',
    disciplines: [
      { name: 'IA industrielle', detail: 'Des modèles conçus pour des données bruitées, rares et liées à la sécurité.' },
      { name: 'Maintenance prédictive', detail: 'Prévision des pannes et de l’usure à partir des capteurs et de l’historique de maintenance.' },
      { name: 'Vision par ordinateur', detail: 'Inspection visuelle, suivi de la sécurité et comptage.' },
      { name: 'IA embarquée', detail: 'Des modèles optimisés qui fonctionnent sur site quand la connexion est limitée.' },
      { name: 'Internet des objets industriel', detail: 'Intégration des capteurs, flux de télémétrie et historiques de données industrielles.' },
      { name: 'Pilotage opérationnel', detail: 'Vues en direct du débit, de la disponibilité et de la qualité.' },
      { name: 'Optimisation des processus', detail: 'Réglage des paramètres d’exploitation et des plannings à partir des données.' },
    ],
    problems: [
      'Les arrêts non planifiés ne sont découverts que lorsque l’équipement s’arrête.',
      'Le contrôle de la qualité est manuel et irrégulier.',
      'Les sites isolés manquent de visibilité et de connexion.',
    ],
    deliverables: ['Évaluation de l’état des données', 'Architecture de télémétrie', 'Modèles prédictifs ou de vision validés', 'Tableaux de bord opérationnels et alertes'],
    stack: ['MQTT, OPC UA', 'Bases de données temporelles', 'PyTorch, ONNX', 'Équipements embarqués (par ex. de classe Jetson)', 'Python'],
  },
};

export const capabilitiesFr: CapabilityDomain[] = capabilities.map((c) => ({ ...c, ...text[c.slug] }));
