import type { Engagement, EngagementModel } from '../types';
import { engagementModels, engagements } from '../engagements';

/**
 * French text of the engagement models and families. It must say exactly what
 * src/content/engagements.ts says: fr.test.ts compares the lists and the
 * figures. Change both files together.
 */
const models: Record<EngagementModel, { name: string; text: string }> = {
  'Strategic assessment': { name: 'Évaluation stratégique', text: 'Un examen à périmètre fixe des objectifs, des systèmes et des données, qui aboutit à une feuille de route hiérarchisée.' },
  'Architecture & technical advisory': { name: 'Conseil technique et architecture', text: 'L’avis d’ingénieurs expérimentés sur l’architecture, le choix des fournisseurs et les risques techniques.' },
  'Proof of concept': { name: 'Preuve de concept', text: 'Un test de faisabilité sur vos données, limité dans le temps, avec des critères de réussite explicites.' },
  'MVP development': { name: 'Développement d’un MVP', text: 'La plus petite version de qualité production sur laquelle de vrais utilisateurs peuvent compter.' },
  'Production implementation': { name: 'Mise en production', text: 'Une réalisation complète, avec intégration, sécurité, tests et documentation.' },
  'Dedicated engineering': { name: 'Ingénierie dédiée', text: 'Une capacité d’ingénierie JABADY intégrée à votre feuille de route.' },
  'Managed operations': { name: 'Exploitation gérée', text: 'Nous surveillons, maintenons et améliorons les systèmes après leur mise en service.' },
};

export const engagementModelsFr = engagementModels.map((m) => models[m.model]);
export const engagementModelNameFr = (m: EngagementModel) => models[m].name;

type EngagementText = Omit<Engagement, 'slug' | 'models'>;

const text: Record<string, EngagementText> = {
  'ai-enterprise-transformation': {
    title: 'IA et transformation de l’entreprise',
    audience: 'Dirigeants et responsables de la transformation qui décident où l’IA et la modernisation doivent d’abord créer de la valeur.',
    problem: 'De nombreux projets possibles, des priorités floues et le risque de financer des pilotes qui n’iront jamais en production.',
    deliverables: ['Évaluation des opportunités et de la maturité', 'Portefeuille de cas d’usage hiérarchisé', 'Architecture cible', 'Feuille de route par étapes avec critères de réussite', 'Socle de gouvernance de l’IA'],
    boundaries: ['La réalisation n’est pas incluse, sauf si elle est cadrée séparément', 'Les recommandations dépendent de l’accès aux personnes, aux systèmes et aux données concernés'],
    stages: ['Entretiens de découverte', 'Examen des systèmes et des données', 'Notation des opportunités', 'Feuille de route et atelier de décision'],
  },
  'enterprise-ai-systems': {
    title: 'Systèmes d’IA d’entreprise',
    audience: 'Organisations prêtes à mettre en production des assistants IA, des agents ou des flux intelligents.',
    problem: 'Des pilotes d’IA qui impressionnent en démonstration, mais sans l’évaluation, l’intégration et les contrôles qu’exige la production.',
    deliverables: ['Service ou flux d’IA en production', 'Suite d’évaluation et seuils de qualité', 'Intégration aux systèmes de référence', 'Garde-fous et contrôle des accès', 'Procédures d’exploitation et transfert'],
    boundaries: ['Les coûts des fournisseurs de modèles sont facturés à part ou payés directement par le client', 'Les objectifs de qualité sont définis sur un jeu d’évaluation convenu ensemble'],
    stages: ['Définition du cas d’usage', 'Preuve de concept', 'Construction pour la production', 'Déploiement contrôlé'],
  },
  'data-industrial-intelligence': {
    title: 'Données et intelligence industrielle',
    audience: 'Responsables des opérations, des données et de l’ingénierie qui ont besoin de données fiables, d’analyses ou de modèles prédictifs.',
    problem: 'Des données d’exploitation, de capteurs ou de transactions précieuses, mais qui ne permettent pas encore de décider à temps.',
    deliverables: ['Évaluation de l’état des données', 'Flux et plateforme de données', 'Tableaux de bord et définitions des indicateurs', 'Modèles prédictifs ou de vision validés', 'Processus de surveillance et de réentraînement'],
    boundaries: ['Les performances des modèles dépendent de l’historique et de la qualité des données, que nous évaluons d’abord', 'L’installation de matériel sur site est coordonnée avec vos équipes ou vos partenaires'],
    stages: ['Évaluation des données', 'Construction du socle', 'Prototype du modèle et test sur l’historique', 'Pilote et passage en exploitation'],
  },
  'managed-ai-technology-operations': {
    title: 'Exploitation gérée de l’IA et des technologies',
    audience: 'Équipes qui veulent garder leurs systèmes intelligents en bon état après la mise en service, sans constituer toute une équipe d’exploitation interne.',
    problem: 'Les systèmes se dégradent après leur lancement\u00a0: les données dérivent, les API changent, les modèles évoluent et les coûts augmentent sans qu’on le remarque.',
    deliverables: ['Surveillance et alertes', 'Réponse aux incidents pendant les heures convenues', 'Revues de qualité des modèles et des instructions', 'Suivi des coûts', 'Liste d’améliorations continues'],
    boundaries: ['Les niveaux de service sont définis dans chaque contrat', 'Couvre les systèmes que nous avons construits ou formellement repris'],
    stages: ['Prise en charge et état initial', 'Exploitation courante', 'Revue périodique'],
  },
  'proprietary-software-platforms': {
    title: 'Logiciels et plateformes propriétaires',
    audience: 'Organisations qui construisent un produit logiciel ou une plateforme interne, et partenaires intéressés par les produits de JABADY Labs.',
    problem: 'Une idée de produit ou de plateforme qui a besoin d’une architecture et d’une ingénierie solides pour atteindre de vrais utilisateurs.',
    deliverables: ['Découverte produit et technique', 'Architecture', 'MVP', 'Plateforme en production avec CI/CD et observabilité'],
    boundaries: ['La propriété intellectuelle est définie dans le contrat', 'La mise sur le marché n’est pas incluse'],
    stages: ['Découverte', 'Architecture', 'MVP', 'Passage à l’échelle'],
  },
};

export const engagementsFr: Engagement[] = engagements.map((e) => ({ ...e, ...text[e.slug] }));
