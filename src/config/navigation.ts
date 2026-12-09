import { capabilities } from '@/content/capabilities';
import { solutions } from '@/content/solutions';
import { frontierAreas } from '@/content/frontier';

export interface NavChild { label: string; href: string; desc?: string }
export interface NavItem { label: string; href: string; children?: NavChild[]; footer?: NavChild }

export const mainNav: NavItem[] = [
  {
    label: 'Company',
    href: '/company',
    children: [
      { label: 'About JABADY', href: '/company', desc: 'Who we are and how we work' },
      { label: 'Vision & Mission', href: '/company#vision', desc: 'Where the company is going' },
      { label: 'Leadership', href: '/company#leadership', desc: 'How the company is led' },
      { label: 'Careers', href: '/company/careers', desc: 'Work with us' },
    ],
  },
  {
    label: 'Capabilities',
    href: '/capabilities',
    children: capabilities.map((c) => ({ label: c.title, href: `/capabilities/${c.slug}`, desc: c.summary })),
    footer: { label: 'All capabilities', href: '/capabilities' },
  },
  { label: 'Industries', href: '/industries' },
  {
    label: 'Solutions',
    href: '/solutions',
    children: solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}` })),
    footer: { label: 'Engagement models', href: '/engagements' },
  },
  { label: 'Products & Labs', href: '/products-labs' },
  {
    label: 'Frontier',
    href: '/frontier',
    children: frontierAreas.map((a) => ({ label: a.title, href: `/frontier/${a.slug}`, desc: a.summary })),
    footer: { label: 'All frontier technologies', href: '/frontier' },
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
];

export const footerNav = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/company' },
      { label: 'Careers', href: '/company/careers' },
      { label: 'Products & Labs', href: '/products-labs' },
      { label: 'Frontier technologies', href: '/frontier' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Capabilities',
    links: capabilities.map((c) => ({ label: c.title, href: `/capabilities/${c.slug}` })),
  },
  {
    title: 'Solutions',
    links: [
      ...solutions.slice(0, 4).map((s) => ({ label: s.title, href: `/solutions/${s.slug}` })),
      { label: 'Engagement models', href: '/engagements' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Insights', href: '/insights' },
      { label: 'ROI Calculator', href: '/tools/roi-calculator' },
      { label: 'Maturity Assessment', href: '/tools/maturity-assessment' },
      { label: 'Industries', href: '/industries' },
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
