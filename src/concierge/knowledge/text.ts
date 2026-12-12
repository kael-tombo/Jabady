/**
 * Text processing shared by lexical retrieval: normalization, tokenization,
 * light stemming and French→English term expansion.
 *
 * The published content is English. Cross-language retrieval works two ways:
 * multilingual embeddings when configured, and — always — this glossary, so a
 * French question still matches English passages with no embedding provider.
 */

const STOP = new Set(
  (
    // English
    'a an and are as at be been but by can could do does for from had has have how i if in into is it its me my of on or our so than that the their them then there these they this to us was we were what when where which who why will with would you your about also any more most not only other some such very just get want like need ' +
    // French
    'au aux avec ce ces cet cette dans de des du elle elles en est et etre eux il ils je la le les leur leurs lui ma mais me mes moi mon ne nos notre nous on ou par pas pour qu que qui sa se ses son sur ta te tes toi ton tu un une vos votre vous y a c d j l m n s t comment quel quelle quels quelles est-ce faire peut peux pouvez veux voudrais souhaite ai avez avons sont suis'
  ).split(/\s+/),
);

export function normalize(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ');
}

function stem(token: string): string {
  if (token.length <= 4) return token;
  for (const suffix of ['ations', 'ation', 'ements', 'ement', 'ings', 'ing', 'ies', 'es', 's']) {
    if (token.endsWith(suffix) && token.length - suffix.length >= 3) {
      return suffix === 'ies' ? `${token.slice(0, -3)}y` : token.slice(0, -suffix.length);
    }
  }
  return token;
}

export function tokenize(text: string): string[] {
  return normalize(text)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map(stem);
}

/** French (accent-stripped, lowercase) → English search terms, plus English synonyms for words visitors use that the site does not. */
const FR_EN: [string, string][] = [
  ['intelligence artificielle', 'artificial intelligence ai'],
  ['apprentissage automatique', 'machine learning'],
  ['maintenance predictive', 'predictive maintenance'],
  ['base de connaissances', 'knowledge base'],
  ['assistant ia', 'ai assistant'],
  ['agent ia', 'ai agent'],
  ['vision par ordinateur', 'computer vision'],
  ['prise de decision', 'decision making'],
  ['etude de cas', 'case study'],
  ['cas d usage', 'use case'],
  ['preuve de concept', 'proof of concept'],
  ['transformation numerique', 'digital transformation'],
  ['service client', 'customer service support'],
  ['chaine d approvisionnement', 'supply chain'],
  ['ressources humaines', 'human resources'],
  ['ia', 'ai'],
  ['automatisation', 'automation'],
  ['automatiser', 'automate automation'],
  ['entreprise', 'enterprise company business'],
  ['entreprises', 'enterprises companies business'],
  ['societe', 'company'],
  ['donnees', 'data'],
  ['connaissances', 'knowledge'],
  ['connaissance', 'knowledge'],
  ['documents', 'documents'],
  ['processus', 'process workflow'],
  ['flux', 'workflow'],
  ['taches', 'tasks'],
  ['repetitives', 'repetitive manual'],
  ['logiciel', 'software'],
  ['logiciels', 'software'],
  ['ingenierie', 'engineering'],
  ['developpement', 'development'],
  ['integration', 'integration'],
  ['infrastructure', 'infrastructure'],
  ['nuage', 'cloud'],
  ['securite', 'security'],
  ['gouvernance', 'governance'],
  ['conformite', 'compliance'],
  ['industrie', 'industry industrial'],
  ['industriel', 'industrial'],
  ['industrielle', 'industrial'],
  ['usine', 'factory plant manufacturing'],
  ['fabrication', 'manufacturing'],
  ['energie', 'energy'],
  ['capteurs', 'sensors'],
  ['secteur', 'industry sector'],
  ['secteurs', 'industries sectors'],
  ['banque', 'banking financial'],
  ['finance', 'finance financial'],
  ['sante', 'healthcare health'],
  ['assurance', 'insurance'],
  ['logistique', 'logistics'],
  ['commerce', 'retail commerce'],
  ['agriculture', 'agriculture'],
  ['mines', 'mining'],
  ['offre', 'offer'],
  ['offres', 'offers'],
  ['tarif', 'price pricing'],
  ['tarifs', 'price pricing'],
  ['prix', 'price pricing'],
  ['cout', 'cost price'],
  ['coute', 'cost price pricing'],
  ['combien', 'price pricing cost'],
  ['devis', 'quotation quote pricing'],
  ['facture', 'invoice document'],
  ['factures', 'invoices documents'],
  ['traitement', 'processing'],
  ['couts', 'costs price'],
  ['budget', 'budget'],
  ['delai', 'timeline duration'],
  ['duree', 'duration'],
  ['semaines', 'weeks'],
  ['pilote', 'pilot'],
  ['feuille de route', 'roadmap'],
  ['strategie', 'strategy'],
  ['conseil', 'consulting advisory'],
  ['consultation', 'consultation call'],
  ['rendez-vous', 'contact meeting consultation'],
  ['reserver', 'booking contact'],
  ['contact', 'contact'],
  ['contacter', 'contact'],
  ['equipe', 'team'],
  ['fondateur', 'founder'],
  ['vision', 'vision'],
  ['valeurs', 'values principles beliefs'],
  ['principes', 'principles'],
  ['methode', 'method methodology'],
  ['methodologie', 'methodology'],
  ['clients', 'clients'],
  ['references', 'references case studies testimonials'],
  ['temoignages', 'testimonials'],
  ['realisations', 'portfolio projects demonstrations'],
  ['projets', 'projects'],
  ['projet', 'project'],
  ['maturite', 'maturity readiness'],
  ['evaluer', 'assess assessment'],
  ['evaluation', 'assessment evaluation'],
  ['calculateur', 'calculator'],
  ['rentabilite', 'roi return'],
  ['robotique', 'robotics robots'],
  ['electronique', 'electronics embedded'],
  ['quantique', 'quantum'],
  ['recherche', 'research search'],
  ['produits', 'products'],
  ['outils', 'tools'],
  ['gratuits', 'free'],
  ['confidentialite', 'privacy'],
  ['vie privee', 'privacy'],
  ['qui etes', 'who about company'],
  ['qui est', 'who about company'],
  ['que faites', 'what do services'],
  ['predire', 'predict predictive'],
  ['pannes', 'failure breakdown downtime'],
  ['panne', 'failure breakdown downtime'],
  ['pompes', 'pumps equipment'],
  ['moteurs', 'motors equipment'],
  ['commencer', 'start first roadmap opportunity'],
  ['aider', 'help'],
  ['moderniser', 'modernize modernization legacy'],
  ['vieux', 'legacy ageing'],
  ['ancien', 'legacy ageing'],
  ['systeme', 'system'],
  ['integrer', 'integrate integration'],
  ['partage', 'share stored'],
  ['retour sur investissement', 'roi return investment'],
  ['how much', 'price pricing'],
  ['cost', 'price pricing'],
  ['start', 'first roadmap opportunity sprint'],
  ['chat', 'conversations assistant stored'],
  ['share', 'stored'],
  ['meeting', 'contact'],
  ['appointment', 'contact meeting'],
['failures', 'failure downtime equipment'],
  ['pumps', 'equipment'],
  ['motors', 'equipment'],
  ['predict', 'predictive'],
];

/** French function words that do not occur in English questions. */
const FRENCH_MARKERS = new Set('les des du une nous vous nos vos notre votre est sont pour avec dans sur que qui quoi comment combien pourquoi cette ces mes je tu il elle pas ne au aux un de j avons suis voudrais souhaite'.split(' '));

export function looksFrench(query: string): boolean {
  return normalize(query).split(/[^a-z]+/).some((w) => FRENCH_MARKERS.has(w));
}

/** Adds English equivalents for French terms found in the query. */
export function expandQuery(query: string): string {
  const n = ` ${normalize(query).replace(/[^a-z0-9-]+/g, ' ')} `;
  const extra: string[] = [];
  for (const [fr, en] of FR_EN) if (n.includes(` ${fr} `)) extra.push(en);
  return extra.length ? `${query} ${extra.join(' ')}` : query;
}
