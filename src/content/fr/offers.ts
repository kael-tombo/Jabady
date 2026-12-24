import type { Offer } from '../types';
import { offers } from '../offers';

/**
 * French text of the starter offers. Scope, durations and exit points must say
 * exactly what src/content/offers.ts says: fr.test.ts compares the lists and
 * the figures. Change both files together.
 */
type OfferText = Pick<Offer, 'title' | 'duration' | 'summary' | 'forWho' | 'outcome' | 'includes' | 'youProvide' | 'notIncluded' | 'exit'>;

const text: Record<string, OfferText> = {
  'ai-opportunity-sprint': {
    title: 'Sprint Opportunités IA',
    duration: '2 semaines',
    summary: 'Identifiez les deux ou trois investissements en IA et en automatisation qui valent la peine dans votre organisation, chiffrés et ordonnés avant toute dépense de développement.',
    forWho: 'Les équipes de direction qui savent que l’IA compte, mais qui n’ont pas de liste de priorités fiable ou croulent sous les propositions de fournisseurs.',
    outcome: 'Une feuille de route hiérarchisée\u00a0: trois cas d’usage avec la valeur attendue, l’état des données, les risques, l’effort et un premier pilote recommandé.',
    includes: [
      'Entretiens avec les responsables des processus et les personnes qui font le travail',
      'Examen des systèmes, des sources de données et des contraintes d’accès',
      'Notation des cas d’usage selon la valeur, la faisabilité et le risque',
      'Une recommandation chiffrée pour le premier pilote',
    ],
    youProvide: ['Un commanditaire habilité à décider', 'Quatre à six heures de disponibilité des responsables de processus', 'Un accès en lecture à la documentation des systèmes'],
    notIncluded: ['Le développement ou le déploiement de logiciels', 'Le choix de fournisseurs en votre nom'],
    exit: 'Vous gardez la feuille de route, que vous poursuiviez ou non avec JABADY.',
  },
  'knowledge-assistant-pilot': {
    title: 'Pilote Assistant de connaissances',
    duration: '6 semaines',
    summary: 'Un assistant qui répond aux questions de vos équipes à partir d’un de vos fonds documentaires, cite ses sources et respecte les droits de lecture de chacun.',
    forWho: 'Les équipes qui perdent des heures à chercher dans des règlements, contrats, procédures ou manuels techniques.',
    outcome: 'Un assistant en service sur un fonds documentaire, utilisé par un groupe pilote, avec une qualité de réponse mesurée et une recommandation\u00a0: continuer ou arrêter.',
    includes: [
      'Connexion à une source documentaire, avec synchronisation des droits d’accès',
      'Recherche, citations et refus de répondre réglés sur vos contenus',
      'Un jeu d’évaluation construit avec vos experts, noté avant et après chaque modification',
      'Un tableau de bord de l’usage et de la qualité pour le groupe pilote',
    ],
    youProvide: ['Un fonds documentaire et son responsable', 'Cinq à vingt utilisateurs pilotes', 'Un choix d’hébergement\u00a0: votre cloud ou le nôtre'],
    notIncluded: ['Le déploiement dans toute l’entreprise', 'Les fonds documentaires sans responsable clairement désigné'],
    exit: 'Arrêt possible après la semaine 2 si l’évaluation montre que les contenus ne permettent pas de réponses fiables.',
  },
  'document-automation-pilot': {
    title: 'Pilote Automatisation documentaire',
    duration: '6 à 8 semaines',
    summary: 'Un flux documentaire à fort volume (factures, déclarations de sinistre ou dossiers de demande) extrait, contrôlé et transmis à votre système, les exceptions étant validées par des personnes.',
    forWho: 'Les équipes financières, opérationnelles et administratives qui ressaisissent des documents entre messageries et logiciels de gestion.',
    outcome: 'Un flux documentaire en production sur un volume pilote, avec le délai de traitement et le taux d’exceptions comparés à la situation de départ.',
    includes: [
      'Extraction avec un indice de confiance pour chaque champ',
      'Règles de contrôle appliquées à vos données de référence',
      'Une file de validation des exceptions, avec piste d’audit',
      'Enregistrement dans un système cible',
    ],
    youProvide: ['Un échantillon de documents réels', 'Les règles que votre équipe applique aujourd’hui', 'Un accès au système cible par API ou par import'],
    notIncluded: ['Plus d’un type de document', 'Le remplacement de votre logiciel de gestion'],
    exit: 'Arrêt possible après la semaine 3 si la précision d’extraction sur vos documents n’atteint pas le seuil convenu.',
  },
  'equipment-health-pilot': {
    title: 'Pilote Santé des équipements',
    duration: '8 à 10 semaines',
    summary: 'Une alerte précoce des pannes pour une catégorie d’équipements, construite sur la télémétrie que vous collectez déjà et éprouvée en parallèle, sans effet sur vos opérations, avant toute modification du plan de maintenance.',
    forWho: 'Les activités minières, industrielles, énergétiques et logistiques où un arrêt imprévu coûte cher.',
    outcome: 'Un modèle qui tourne en parallèle sur une catégorie d’équipements, ses alertes comparées aux événements réels, et une décision sur la mise en service.',
    includes: [
      'Vérification de la télémétrie et de l’historique de maintenance',
      'Préparation des variables et modèle d’anomalie ou de dégradation',
      'Seuils d’alerte fixés selon le coût d’une panne non détectée',
      'Rapport de la phase en parallèle, examiné avec votre équipe de maintenance',
    ],
    youProvide: ['La télémétrie d’une catégorie d’équipements', 'L’historique des bons de travail ou des pannes', 'Un responsable maintenance pour examiner les alertes'],
    notIncluded: ['L’installation de nouveaux capteurs', 'La modification des plans de maintenance avant l’examen des résultats de la phase en parallèle'],
    exit: 'Arrêt possible après la vérification des données en semaine 2 si l’historique ne permet pas de construire un modèle\u00a0; vous gardez le rapport des lacunes.',
  },
};

export const offersFr: Offer[] = offers.map((o) => {
  const t = text[o.slug];
  if (!t) throw new Error(`Missing French text for offer ${o.slug}`);
  return { ...o, ...t };
});

export const designPartnerFr = {
  title: 'Programme de partenaires de conception',
  text: 'Nous accueillons un petit nombre de partenaires de conception pour les offres de démarrage. Des ingénieurs expérimentés travaillent sur votre problème et vous participez directement au choix de ce que nous construisons ensuite. En retour, nous demandons des avis francs et, si le travail porte ses fruits, l’autorisation d’en parler publiquement.',
  terms: [
    'Toute offre de démarrage, adaptée à votre situation',
    'L’implication du fondateur, du premier échange à la passation',
    'Une référence publique uniquement avec votre accord écrit, et seulement si le résultat le mérite',
  ],
};

export const industryTitlesFr: Record<string, string> = {
  'enterprise-operations': 'Entreprise et opérations',
  'industrial-infrastructure': 'Industrie et infrastructures',
  'specialized-ecosystems': 'Écosystèmes numériques spécialisés',
};

/** Link labels only. The reference designs they open are still in English; the solutions are in French. */
export const linkedTitlesFr: Record<string, string> = {
  'permission-aware-rag': 'assistant documentaire respectant les droits d’accès',
  'invoice-workflow-orchestration': 'du document à l’ERP avec validation humaine',
  'predictive-maintenance-pipeline': 'maintenance prédictive des machines tournantes',
  'enterprise-data-knowledge-intelligence': 'données et connaissances d’entreprise',
  'enterprise-workflow-intelligence': 'processus d’entreprise',
  'predictive-decision-intelligence': 'prévision et aide à la décision',
};
