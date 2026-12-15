import type { RoiInputs, RoiResult } from '@/lib/roi';
import type { MaturityDimension } from '@/lib/maturity';

/** French text of the two free tools. Calculations stay in src/lib and are shared by both languages. */

export const roiFieldsFr: Record<keyof RoiInputs, { label: string; hint: string }> = {
  people: { label: 'Personnes concernées', hint: 'Salariés qui effectuent ce processus' },
  hoursPerOccurrence: { label: 'Heures par exécution', hint: 'Temps passé par une personne à chaque fois' },
  occurrencesPerMonth: { label: 'Exécutions par mois', hint: 'Nombre de fois par personne' },
  hourlyCost: { label: 'Coût horaire du travail', hint: 'Charges comprises, dans votre devise' },
  coverageLow: { label: 'Part automatisée, prudente', hint: 'Part du travail automatisée' },
  coverageHigh: { label: 'Part automatisée, attendue', hint: 'Part du travail automatisée' },
  implementationCost: { label: 'Coût de mise en place (unique)', hint: 'Conception, développement, intégration, tests' },
  monthlyOperatingCost: { label: 'Coût d’exploitation par mois', hint: 'Hébergement, licences, usage des modèles, maintenance' },
  monthlySupervisionHours: { label: 'Heures de supervision par mois', hint: 'Traitement des exceptions et surveillance' },
};

export const confidenceFr: Record<RoiResult['confidence'], string> = { low: 'faible', moderate: 'modérée', reasonable: 'raisonnable' };

const roiMessages: Record<string, string> = {
  'Conservative coverage cannot exceed expected coverage': 'La part prudente ne peut pas dépasser la part attendue',
  'Enter the people, time and frequency involved': 'Indiquez le nombre de personnes, le temps passé et la fréquence',
  'Wide gap between conservative and expected coverage': 'Écart important entre la part prudente et la part attendue',
  'Expected coverage above 80% is rarely achieved without process redesign': 'Automatiser plus de 80\u00a0% du travail est rare sans revoir le processus',
  'No supervision time entered; most automations need some': 'Aucun temps de supervision indiqué\u00a0; la plupart des automatisations en demandent',
  'No operating cost entered; production systems have running costs': 'Aucun coût d’exploitation indiqué\u00a0; un système en production en a toujours',
  'No implementation cost entered': 'Aucun coût de mise en place indiqué',
};

/** Translates a message from src/lib/roi.ts. fr.test.ts checks that none is missing. */
export function roiMessageFr(message: string): string {
  const range = message.match(/^(\w+) must be (zero or more|between 0 and 100)$/);
  if (range) {
    const field = roiFieldsFr[range[1] as keyof RoiInputs];
    return `«\u00a0${field.label}\u00a0»\u00a0: indiquez un nombre ${range[2] === 'zero or more' ? 'positif ou nul' : 'entre 0 et 100'}`;
  }
  return roiMessages[message] ?? message;
}

export const dimensionsFr: Record<string, Omit<MaturityDimension, 'id'>> = {
  data: {
    title: 'Maturité des données',
    question: 'Comment les données opérationnelles sont-elles gérées aujourd’hui\u00a0?',
    options: [
      'Surtout dans des tableurs et des fichiers individuels',
      'Dans des applications métier, mais rarement combinées',
      'Centralisées pour le reporting, avec quelques contrôles de qualité',
      'Plateforme gouvernée, avec responsables, définitions et suivi de la qualité',
    ],
    gap: 'Les données sont dispersées ou peu fiables, ce qui limite le reporting, l’automatisation et l’IA.',
    nextStep: 'Recensez les principales sources de données, désignez des responsables et définissez les dix indicateurs qui comptent le plus.',
  },
  architecture: {
    title: 'Architecture logicielle',
    question: 'Vos systèmes principaux fonctionnent-ils bien ensemble\u00a0?',
    options: [
      'Les systèmes sont isolés\u00a0; les données sont ressaisies de l’un à l’autre',
      'Quelques intégrations point à point, souvent fragiles',
      'La plupart des systèmes principaux sont reliés par des API',
      'Architecture documentée, avec des intégrations gérées et surveillées',
    ],
    gap: 'La dette d’intégration rend chaque changement lent et risqué.',
    nextStep: 'Cartographiez les systèmes et les flux de données, puis donnez la priorité aux intégrations qui suppriment le plus de travail manuel.',
  },
  automation: {
    title: 'Automatisation des processus',
    question: 'Comment les processus répétitifs sont-ils traités\u00a0?',
    options: [
      'Manuellement, étape par étape',
      'Quelques automatisations ou macros isolées',
      'Plusieurs processus automatisés et surveillés',
      'Processus orchestrés et mesurés, avec gestion des exceptions',
    ],
    gap: 'Des personnes qualifiées passent beaucoup de temps sur des tâches répétitives.',
    nextStep: 'Mesurez la situation de départ d’un processus à fort volume, puis testez son automatisation orchestrée en mesurant les résultats.',
  },
  ai: {
    title: 'Préparation à l’IA',
    question: 'Où en est votre organisation avec l’IA\u00a0?',
    options: [
      'Aucun usage structuré de l’IA',
      'Usage informel et individuel d’outils d’IA publics',
      'Un ou plusieurs pilotes avec des cas d’usage définis',
      'IA en production, avec évaluation et responsables désignés',
    ],
    gap: 'L’usage de l’IA est absent ou sans cadre\u00a0: ni la valeur ni le risque ne sont maîtrisés.',
    nextStep: 'Menez une étude d’opportunités et retenez un cas d’usage avec des données claires et une valeur mesurable.',
  },
  governance: {
    title: 'Sécurité et gouvernance',
    question: 'Comment la sécurité, les accès et les risques liés à l’IA sont-ils encadrés\u00a0?',
    options: [
      'De façon informelle, selon les personnes',
      'Règles de base, appliquées de manière inégale',
      'Contrôle des accès et pratiques de sécurité définis',
      'Gouvernance formelle couvrant l’usage de l’IA, les données et le risque des modèles',
    ],
    gap: 'La sécurité et la gouvernance de l’IA ne sont pas encore systématiques.',
    nextStep: 'Définissez des règles d’accès, une charte d’usage de l’IA et un inventaire des systèmes qui traitent des données sensibles.',
  },
  visibility: {
    title: 'Visibilité opérationnelle',
    question: 'En combien de temps la direction voit-elle la performance opérationnelle\u00a0?',
    options: [
      'Rapports compilés à la main, souvent en retard',
      'Tableaux de bord périodiques, en partie manuels',
      'Tableaux de bord automatisés pour les indicateurs clés',
      'Visibilité en temps quasi réel, avec alertes et prévisions',
    ],
    gap: 'Les décisions reposent sur des informations tardives ou incomplètes.',
    nextStep: 'Automatisez le suivi d’un petit nombre d’indicateurs opérationnels convenus.',
  },
};

export const levelsFr: Record<string, { name: string; text: string }> = {
  Foundational: { name: 'Fondations', text: 'Les processus et les données sont en grande partie manuels. La priorité est de bâtir des bases fiables avant une IA avancée.' },
  Developing: { name: 'En développement', text: 'Des systèmes numériques existent, mais ils sont dispersés. L’intégration et une automatisation ciblée apporteront le plus de valeur.' },
  Established: { name: 'Établi', text: 'Les bases sont solides. Vous êtes prêt pour des projets d’IA et de données en production, avec des objectifs mesurables.' },
  Advanced: { name: 'Avancé', text: 'Bases et gouvernance sont mûres. Concentrez-vous sur le passage à l’échelle des systèmes intelligents pour en tirer un avantage.' },
};
