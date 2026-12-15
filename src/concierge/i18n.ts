/** Visitor-facing strings for the concierge, in English and French. */

export type ConciergeLocale = 'en' | 'fr';

export const greeting: Record<ConciergeLocale, string> = {
  en: "Hello! I'm Jabady AI, your intelligent business assistant.\n\nI can help you explore our services, identify opportunities for automation, understand AI solutions and discuss your next project.\n\nWhat would you like to achieve?",
  fr: "Bonjour ! Je suis Jabady AI, votre assistant intelligent chez Jabady Consulting.\n\nJe peux vous aider à découvrir nos services, identifier des opportunités d'automatisation, explorer des solutions IA et discuter de votre prochain projet.\n\nQuel objectif souhaitez-vous atteindre ?",
};

export interface Starter { id: string; label: string; prompt: string }

const starters: Record<ConciergeLocale, Starter[]> = {
  en: [
    { id: 'ai', label: 'Explore AI solutions', prompt: 'What AI solutions does JABADY build?' },
    { id: 'automate', label: 'Automate business processes', prompt: 'I want to automate repetitive processes in my business. Where should I start?' },
    { id: 'assistant', label: 'Build an enterprise AI assistant', prompt: 'How would you build an AI assistant grounded in our internal documents?' },
    { id: 'software', label: 'Discuss a software project', prompt: 'I have a software engineering project I would like to discuss.' },
    { id: 'company', label: 'Discover JABADY', prompt: 'Who is JABADY and how do you work with clients?' },
    { id: 'readiness', label: "Assess my AI readiness", prompt: "How can I assess my company's AI readiness?" },
  ],
  fr: [
    { id: 'ai', label: 'Explorer les solutions IA', prompt: 'Quelles solutions IA JABADY construit-elle ?' },
    { id: 'automate', label: 'Automatiser mes processus', prompt: "Je veux automatiser des processus répétitifs dans mon entreprise. Par où commencer ?" },
    { id: 'assistant', label: 'Créer un assistant IA d’entreprise', prompt: 'Comment construiriez-vous un assistant IA fondé sur nos documents internes ?' },
    { id: 'software', label: 'Discuter d’un projet logiciel', prompt: "J'ai un projet d'ingénierie logicielle dont j'aimerais discuter." },
    { id: 'company', label: 'Découvrir JABADY', prompt: 'Qui est JABADY et comment travaillez-vous avec vos clients ?' },
    { id: 'readiness', label: 'Évaluer ma maturité IA', prompt: 'Comment évaluer la maturité IA de mon entreprise ?' },
  ],
};

/** Page-aware starters: the first suggestion follows the page the visitor is reading. */
export function startersFor(locale: ConciergeLocale, path = '/'): Starter[] {
  const pagePath = path.replace(/^\/fr(?=\/)/, '');
  const base = starters[locale];
  const fr = locale === 'fr';
  const contextual: Starter | null = pagePath.startsWith('/solutions/')
    ? { id: 'page', label: fr ? 'Cette solution pour moi ?' : 'Is this solution right for me?', prompt: fr ? `Cette solution (${pagePath}) convient-elle à mon entreprise ?` : `Would the solution on ${pagePath} fit my business?` }
    : pagePath.startsWith('/capabilities/')
      ? { id: 'page', label: fr ? 'Expliquer cette capacité' : 'Explain this capability', prompt: fr ? `Expliquez la capacité présentée sur ${pagePath} et quand elle est utile.` : `Explain the capability on ${pagePath} and when it is useful.` }
      : pagePath.startsWith('/offers')
        ? { id: 'page', label: fr ? 'Quelle offre choisir ?' : 'Which offer fits me?', prompt: fr ? 'Quelle offre de démarrage me conviendrait le mieux ?' : 'Which starter offer would fit my situation best?' }
        : pagePath.startsWith('/industries')
          ? { id: 'page', label: fr ? 'Mon secteur' : 'My industry', prompt: fr ? 'Que proposez-vous pour mon secteur ?' : 'What do you offer for my industry?' }
          : null;
  return contextual ? [contextual, ...base.slice(0, 5)] : base;
}

const FR_MARKERS = /\b(bonjour|merci|je|j'|nous|vous|votre|vos|est-ce|pourquoi|comment|quel(le)?s?|entreprise|projet|besoin|avec|pour|dans|une?|des|les|sur|pas|c'est|qu'|d'|l')\b|[àâçéèêëîïôûùüÿœ]/gi;
const EN_MARKERS = /\b(hello|hi|thanks|the|and|you|your|we|our|what|how|why|which|company|project|need|with|for|is|are|can|do|does|i'm|i)\b/gi;

/** Lightweight language detection for French vs English. Falls back to the given locale. */
export function detectLocale(text: string, fallback: ConciergeLocale = 'en'): ConciergeLocale {
  const fr = text.match(FR_MARKERS)?.length ?? 0;
  const en = text.match(EN_MARKERS)?.length ?? 0;
  if (fr === 0 && en === 0) return fallback;
  if (fr > en) return 'fr';
  if (en > fr) return 'en';
  return fallback;
}

export function browserLocale(lang: string | undefined): ConciergeLocale {
  return lang?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

export const consentText: Record<'contact_follow_up' | 'booking' | 'handoff', { version: string } & Record<ConciergeLocale, string>> = {
  contact_follow_up: {
    version: 'contact-v1',
    en: 'I agree that JABADY stores my contact details and this conversation summary to follow up on my request. I can ask for deletion at any time.',
    fr: "J'accepte que JABADY conserve mes coordonnées et le résumé de cette conversation pour donner suite à ma demande. Je peux en demander la suppression à tout moment.",
  },
  booking: {
    version: 'booking-v1',
    en: 'I agree that JABADY uses my name and email to schedule this consultation.',
    fr: "J'accepte que JABADY utilise mon nom et mon e-mail pour planifier cette consultation.",
  },
  handoff: {
    version: 'handoff-v1',
    en: 'I agree that a JABADY team member reads this conversation and contacts me.',
    fr: "J'accepte qu'un membre de l'équipe JABADY lise cette conversation et me contacte.",
  },
};
