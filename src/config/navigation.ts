import { solutions } from '@/content/solutions';
import { offers } from '@/content/offers';

export interface NavChild { label: string; href: string; desc?: string }
export interface NavItem { label: string; href: string; children?: NavChild[]; footer?: NavChild }

/**
 * Six top-level items, ordered by what a buyer needs first: how to start (Offers),
 * what we build (Solutions), where (Industries), proof and the long term (Labs),
 * thinking (Insights), and who we are (Company). Capabilities and Frontier stay
 * one click away, inside Solutions and Labs.
 */
export const mainNav: NavItem[] = [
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
    label: 'Labs',
    href: '/products-labs',
    children: [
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

export const footerNav = [
  {
    title: 'Start here',
    links: [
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
