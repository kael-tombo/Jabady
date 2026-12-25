import type { FrontierStatus } from '../types';

/** Link labels only. The pages they open are still in English. */
export const frontierLinksFr: Record<string, string> = {
  'edge-physical-ai': 'IA embarquée et physique',
  'next-generation-ai-data': 'IA et données de nouvelle génération',
  'energy-climate-technology': 'Technologies de l’énergie et du climat',
  'robotics-autonomous-systems': 'Robotique et systèmes autonomes',
  'embedded-systems-electronics': 'Systèmes embarqués et électronique',
  'quantum-technologies': 'Technologies quantiques',
};

export const frontierStatusFr: Record<FrontierStatus, { label: string; meaning: string }> = {
  delivering: { label: 'Proposé', meaning: 'Proposé aux clients aujourd’hui, par des personnes qui l’ont déjà fait.' },
  extending: { label: 'En extension', meaning: 'Prolonge directement ce que nous livrons aujourd’hui. Une partie est déjà disponible.' },
  exploring: { label: 'En exploration', meaning: 'Une direction de recherche. Nous développons des connaissances et des partenariats\u00a0; ce n’est pas encore un service proposé.' },
};
