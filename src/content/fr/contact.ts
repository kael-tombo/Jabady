import { budgetRanges, projectTypes, timelines, validateContact } from '@/lib/contact-schema';

/**
 * French text of the contact form. Only labels are translated: the form submits the
 * English values from src/lib/contact-schema.ts, so leads are stored the same way in both languages.
 */
export const projectTypesFr: Record<(typeof projectTypes)[number], string> = {
  'AI & enterprise transformation': 'Transformation de l’entreprise et IA',
  'Enterprise AI system': 'Système d’IA pour l’entreprise',
  'Data & industrial intelligence': 'Données et intelligence industrielle',
  'Managed AI & technology operations': 'Exploitation gérée de l’IA et des technologies',
  'Software or platform development': 'Développement de logiciel ou de plateforme',
  'Frontier technology or research partnership': 'Technologies de pointe ou partenariat de recherche',
  'Partnership inquiry': 'Demande de partenariat',
  Other: 'Autre',
};

export const timelinesFr: Record<(typeof timelines)[number], string> = {
  'Exploring options': 'En phase d’exploration',
  'Within 3 months': 'Dans les 3 mois',
  '3–6 months': '3 à 6 mois',
  'More than 6 months': 'Plus de 6 mois',
};

export const budgetRangesFr: Record<(typeof budgetRanges)[number], string> = {
  'Prefer not to say': 'Je préfère ne pas le dire',
  'Under USD 10k': 'Moins de 10 000 USD',
  'USD 10k–50k': '10 000 à 50 000 USD',
  'USD 50k–150k': '50 000 à 150 000 USD',
  'Above USD 150k': 'Plus de 150 000 USD',
};

const messages: Record<string, string> = {
  'Please enter your name.': 'Indiquez votre nom.',
  'Name is too long.': 'Le nom est trop long.',
  'Please enter your professional email.': 'Indiquez votre e-mail professionnel.',
  'Please enter a valid email address.': 'Indiquez une adresse e-mail valide.',
  'Please enter your company or organization.': 'Indiquez votre entreprise ou organisation.',
  'Company name is too long.': 'Le nom de l’entreprise est trop long.',
  'Please choose a project type.': 'Choisissez un type de projet.',
  'Please choose a timeline.': 'Choisissez un calendrier.',
  'Please choose a valid budget range.': 'Choisissez une fourchette de budget valide.',
  'Please describe the challenge in at least 20 characters.': 'Décrivez le problème en 20 caractères au moins.',
  'Description is too long.': 'La description est trop longue.',
  // src/app/api/contact/route.ts
  'Too many submissions. Please try again later.': 'Trop d’envois. Réessayez plus tard.',
  'Bot verification failed. Please refresh the page and try again.': 'La vérification anti-robot a échoué. Actualisez la page et réessayez.',
  'Please correct the highlighted fields.': 'Corrigez les champs signalés.',
  'We could not record your message right now. Please try again in a few minutes.': 'Nous n’avons pas pu enregistrer votre message. Réessayez dans quelques minutes.',
};

/** Translates a message from the contact schema or API. An unknown one becomes a general French error. */
export const contactMessageFr = (message: string): string =>
  messages[message] ?? 'Une erreur est survenue. Réessayez.';

export const hasContactMessageFr = (message: string) => message in messages;

type Errors = Extract<ReturnType<typeof validateContact>, { ok: false }>['errors'];
export const contactErrorsFr = (errors: Errors): Errors =>
  Object.fromEntries(Object.entries(errors).map(([k, v]) => [k, contactMessageFr(v)]));
