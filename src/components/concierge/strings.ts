import type { Locale } from './client';

const strings = {
  en: {
    privateArchive: 'private archive', yourMessage: 'Your message', regenerate: 'Answer again', expand: 'Open the full page',
    conversationGone: 'This conversation has expired or was deleted.', conversationFull: 'This conversation has reached its length limit. Start a new one to continue.',
    connecting: 'Connecting to Jabady AI…', connectionFailed: 'We couldn’t connect to your conversation. Try again, or contact the team directly.', stopped: 'Reply stopped.', latestReply: 'Latest reply',
    open: 'Open Jabady AI assistant', close: 'Close assistant', title: 'Jabady AI', subtitle: 'Business assistant · answers from verified JABADY sources',
    placeholder: 'Ask about services, automation, AI…', send: 'Send', stop: 'Stop', menu: 'Assistant options', newChat: 'New conversation', erase: 'Delete my conversation',
    eraseConfirm: 'Delete this conversation from JABADY servers? Contact details and a request you already agreed to send to the team are kept; ask the team to delete them.', eraseFailed: 'Your conversation was not deleted. Check your connection and try again.', talkToTeam: 'Talk to the team', language: 'Français',
    thinking: 'Thinking', searching: 'Searching verified sources', working: 'Working', writingBrief: 'Writing your project brief', analysing: 'Looking at your situation', sources: 'Sources', copy: 'Copy', copied: 'Copied', retry: 'Retry',
    helpful: 'Helpful', notHelpful: 'Not helpful', thanks: 'Thanks for the feedback', errorGeneric: 'Something went wrong.', connectionLost: 'The connection was lost. Check your internet connection and try again.', rateLimited: 'Too many messages — please wait a moment.',
    privacyLine: 'AI can make mistakes. Conversations are stored for up to 90 days; contact details only with your consent.', privacy: 'Privacy policy',
    briefLabel: 'Preliminary project brief', saved: 'saved', briefNote: 'Generated from this conversation and subject to review by the JABADY team. Not a proposal or quotation.',
    view: 'View brief', hide: 'Hide', approvalTitle: 'Your approval is required', approve: 'Approve', decline: 'Decline',
    approvedNote: 'Approved. The result appears below.', rejectedNote: 'Declined. Nothing was done.', expired: 'This request expired. Ask the assistant again if you still want it.',
    approvalFootnote: 'Nothing happens until you approve. Approving this does not authorize anything else.',
    consentTitle: 'Your consent', accept: 'I agree', noThanks: 'No thanks', consentGiven: 'Thank you — consent recorded.', consentDeclined: 'Understood. Nothing will be stored.',
    consentFollowUp: 'I agree — please continue.', consentDeclinedMsg: 'I prefer not to share my details.',
    slotsTitle: 'Available times', slotsNote: 'Shown in your local time. Picking one prepares a booking for your approval.', noSlots: 'No open times in the next two weeks.', moreTimes: 'More times',
    pickSlot: 'I would like the slot on', handoffTitle: 'Handoff requested', handoffNote: 'A JABADY team member will review this conversation and get back to you.',
    draftTitle: 'Email draft', subject: 'Subject', draftNote: 'Draft only — nothing has been sent.',
    leadTitle: 'Talk to the JABADY team', leadNote: 'We usually reply within two business days.', name: 'Name', email: 'Email', company: 'Company', need: 'What would you like to achieve?',
    leadConsent: 'I agree that JABADY stores my contact details and this conversation summary to follow up on my request.', cancel: 'Cancel',
    leadDone: 'Thank you — the team has your request.',
    sendToTeam: 'Send my request to the team', relatedPages: 'Pages on this topic', tryAgain: 'Try again',
    internalReason: 'Internal testing: the AI model’s allowance is used up. It reopens at', internalOther: 'Internal testing:',
  },
  fr: {
    privateArchive: 'archive privée', yourMessage: 'Votre message', regenerate: 'Répondre à nouveau', expand: 'Ouvrir en pleine page',
    conversationGone: 'Cette conversation a expiré ou a été supprimée.', conversationFull: 'Cette conversation a atteint sa longueur maximale. Commencez-en une nouvelle pour continuer.',
    connecting: 'Connexion à Jabady AI…', connectionFailed: 'Impossible de se connecter à votre conversation. Réessayez ou contactez directement l’équipe.', stopped: 'Réponse arrêtée.', latestReply: 'Dernière réponse',
    open: "Ouvrir l'assistant Jabady AI", close: "Fermer l'assistant", title: 'Jabady AI', subtitle: 'Assistant métier · réponses issues de sources JABADY vérifiées',
    placeholder: 'Posez une question sur nos services, l’automatisation, l’IA…', send: 'Envoyer', stop: 'Arrêter', menu: "Options de l'assistant", newChat: 'Nouvelle conversation', erase: 'Supprimer ma conversation',
    eraseConfirm: "Supprimer cette conversation des serveurs JABADY ? Les coordonnées et la demande que vous avez accepté d'envoyer à l'équipe sont conservées ; demandez à l'équipe de les supprimer.", eraseFailed: "Votre conversation n'a pas été supprimée. Vérifiez votre connexion et réessayez.", talkToTeam: "Parler à l'équipe", language: 'English',
    thinking: 'Réflexion', searching: 'Recherche dans les sources vérifiées', working: 'En cours', writingBrief: 'Rédaction de votre brief de projet', analysing: 'Analyse de votre situation', sources: 'Sources', copy: 'Copier', copied: 'Copié', retry: 'Réessayer',
    helpful: 'Utile', notHelpful: 'Pas utile', thanks: 'Merci pour votre retour', errorGeneric: "Une erreur s'est produite.", connectionLost: 'La connexion a été interrompue. Vérifiez votre connexion internet et réessayez.', rateLimited: 'Trop de messages — patientez un instant.',
    privacyLine: "L'IA peut se tromper. Les conversations sont conservées 90 jours maximum ; vos coordonnées uniquement avec votre accord.", privacy: 'Politique de confidentialité',
    briefLabel: 'Brief de projet préliminaire', saved: 'enregistré', briefNote: "Généré à partir de cette conversation, à valider par l'équipe JABADY. Ni une proposition ni un devis.",
    view: 'Voir le brief', hide: 'Masquer', approvalTitle: 'Votre accord est nécessaire', approve: 'Approuver', decline: 'Refuser',
    approvedNote: 'Approuvé. Le résultat apparaît ci-dessous.', rejectedNote: "Refusé. Rien n'a été fait.", expired: "Cette demande a expiré. Redemandez à l'assistant si besoin.",
    approvalFootnote: "Rien ne se passe sans votre accord. Cet accord n'autorise rien d'autre.",
    consentTitle: 'Votre consentement', accept: "J'accepte", noThanks: 'Non merci', consentGiven: 'Merci — consentement enregistré.', consentDeclined: "Compris. Rien ne sera conservé.",
    consentFollowUp: "J'accepte — vous pouvez continuer.", consentDeclinedMsg: 'Je préfère ne pas partager mes coordonnées.',
    slotsTitle: 'Créneaux disponibles', slotsNote: 'Affichés dans votre heure locale. Choisir un créneau prépare une réservation soumise à votre accord.', noSlots: 'Aucun créneau libre dans les deux prochaines semaines.', moreTimes: "Plus d'horaires",
    pickSlot: 'Je souhaite le créneau du', handoffTitle: 'Transfert demandé', handoffNote: "Un membre de l'équipe JABADY va lire cette conversation et revenir vers vous.",
    draftTitle: 'Brouillon d’e-mail', subject: 'Objet', draftNote: "Brouillon uniquement — rien n'a été envoyé.",
    leadTitle: "Parler à l'équipe JABADY", leadNote: 'Nous répondons généralement sous deux jours ouvrés.', name: 'Nom', email: 'E-mail', company: 'Entreprise', need: 'Quel objectif souhaitez-vous atteindre ?',
    leadConsent: "J'accepte que JABADY conserve mes coordonnées et le résumé de cette conversation pour donner suite à ma demande.", cancel: 'Annuler',
    leadDone: "Merci — l'équipe a bien reçu votre demande.",
    sendToTeam: "Envoyer ma demande à l'équipe", relatedPages: 'Pages sur ce sujet', tryAgain: 'Réessayer',
    internalReason: 'Test interne : le quota du modèle d’IA est épuisé. Il rouvre à', internalOther: 'Test interne :',
  },
} as const;

export type StringKey = keyof (typeof strings)['en'];

export function t(locale: Locale, key: StringKey): string {
  return strings[locale][key];
}
