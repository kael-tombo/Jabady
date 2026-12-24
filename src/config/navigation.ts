import { solutions } from '@/content/solutions';
import { offers } from '@/content/offers';
import { modes } from '@/concierge/modes';
import { chatEnabled, conciergePath, modeUrl } from '@/components/concierge/ask';

export interface NavChild { label: string; href: string; desc?: string }
export interface NavItem {
  label: string; href: string; children?: NavChild[]; footer?: NavChild;
  /** Set apart from the other items. */
  accent?: boolean;
}

/** Jabady AI's own menu: one entry per reason to come, then the page itself. */
export const conciergeNav = (fr: boolean): NavItem => ({
  label: fr ? 'Concierge IA' : 'AI Concierge', href: conciergePath(fr), accent: true,
  children: modes.map((m) => ({ label: m.name[fr ? 1 : 0], href: modeUrl(fr, m.id), desc: m.helps[fr ? 1 : 0] })),
  footer: {
    label: chatEnabled ? (fr ? 'Commencer une conversation' : 'Start a conversation') : (fr ? 'Ouvrir le Concierge IA' : 'Open the AI Concierge'),
    href: conciergePath(fr),
  },
});

/** Discovery and buyer routes share the same desktop and mobile menu. */
export const mainNav: NavItem[] = [
  conciergeNav(false),
  {
    label: 'Explore', href:'/explore',
    children: [
      {label:'Explore everything', href:'/explore'},
      {label:'Our ecosystem', href:'/ecosystem'},
      {label:'Technologies', href:'/technologies'},
      {label:'Technology intersections', href:'/convergence'},
      {label:'Products', href:'/products'},
    ]
  },
  {
    label: 'Offers',
    href: '/offers',
    children: offers.map((o) => ({ label: o.title, href: `/offers#${o.slug}`, desc: o.duration })),
    footer: { label: 'Compare all offers', href: '/offers' },
  },
  {
    label: 'Solutions',
    href: '/solutions',
    children: [
      ...solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}` })),
      { label: 'Capabilities behind them', href: '/capabilities' },
    ],
    footer: { label: 'Engagement models', href: '/engagements' },
  },
  { label: 'Industries', href: '/industries' },
  {
    label: 'Research', href: '/research',
    children: [
      {label:'Research programs', href:'/research'},
      { label: 'Products & free tools', href: '/products-labs', desc: 'What you can use today' },
      { label: 'Engineering demonstrations', href: '/products-labs#demonstrations', desc: 'Reference designs, labelled honestly' },
      { label: 'Frontier technologies', href: '/frontier', desc: 'Edge AI, energy, robotics, electronics, quantum' },
    ],
  },
  {
    label: 'Insights',
    href: '/insights',
    children: [
      { label: 'Articles', href: '/insights', desc: 'Engineering and strategy notes' },
      { label: 'ROI Calculator', href: '/tools/roi-calculator', desc: 'Transparent automation estimate' },
      { label: 'Maturity Assessment', href: '/tools/maturity-assessment', desc: 'Six-dimension readiness check' },
    ],
  },
  {
    label: 'Company',
    href: '/company',
    children: [
      { label: 'About JABADY', href: '/company', desc: 'Who we are and how we work' },
      { label: 'Vision & philosophy', href: '/company/vision', desc: 'Purpose, beliefs and the long-term path' },
      { label: 'Leadership', href: '/company#leadership', desc: 'How the company is led' },
      { label: 'Careers', href: '/company/careers', desc: 'Work with us' },
    ],
  },
];

/** French pages keep one flat level: only the sections that exist in French. */
export const mainNavFr: NavItem[] = [
  conciergeNav(true),
  { label: 'Offres', href: '/fr/offers' },
  { label: 'Solutions', href: '/fr/solutions' },
  { label: 'Explorer', href: '/fr/explore' },
  { label: 'Écosystème', href: '/fr/ecosystem' },
  { label: 'Technologies', href: '/fr/technologies' },
  { label: 'Secteurs', href: '/fr/industries' },
  { label: 'Produits', href: '/fr/products' },
  { label: 'Recherche', href: '/fr/research' },
];

export const footerNav = [
  {
    title: 'Start here', links: [
      {label:'AI Concierge',href:'/ai-concierge'},
      {label:'Explore the ecosystem',href:'/explore'},
      ...offers.map((o) => ({ label: o.title, href: `/offers#${o.slug}` })),
      { label: 'Design partners', href: '/offers#partner-title' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      ...solutions.slice(0, 4).map((s) => ({ label: s.title, href: `/solutions/${s.slug}` })),
      { label: 'Capabilities', href: '/capabilities' },
      { label: 'Engagement models', href: '/engagements' },
    ],
  },
  {
    title: 'Labs & Resources',
    links: [
      { label: 'Products & Labs', href: '/products-labs' },
      { label: 'Frontier technologies', href: '/frontier' },
      { label: 'Insights', href: '/insights' },
      { label: 'ROI Calculator', href: '/tools/roi-calculator' },
      { label: 'Maturity Assessment', href: '/tools/maturity-assessment' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/company' },
      { label: 'Vision & philosophy', href: '/company/vision' },
      { label: 'Industries', href: '/industries' },
      { label: 'Careers', href: '/company/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

/**
 * Links for a group in the mobile menu. The section's own page comes first: as the
 * existing link to it when there is one (e.g. "All capabilities"), otherwise as a
 * generated "<Section> overview" link, so no page is listed twice.
 */
export function mobileGroupLinks(item: NavItem): NavChild[] {
  const links = [...(item.children ?? []), ...(item.footer ? [item.footer] : [])];
  const own = links.find((l) => l.href === item.href);
  const rest = links.filter((l) => l !== own);
  return [own ?? { label: `${item.label} overview`, href: item.href }, ...rest];
}
