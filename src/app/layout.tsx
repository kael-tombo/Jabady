import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import './globals.css';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import Reveal from '@/components/site/Reveal';
import JsonLd from '@/components/site/JsonLd';
import CookieConsent from '@/components/jabady/CookieConsent';
import Analytics from '@/components/jabady/Analytics';
import ConciergeLauncher from '@/components/concierge/ConciergeLauncher';
import { site, socialLinks, absoluteUrl } from '@/config/site';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });

const title = `${site.name} — ${site.tagline.replace(/\.$/, '')}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: `${site.valueProposition} Start with a fixed-scope pilot.`,
  applicationName: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title,
    description: site.valueProposition,
    locale: 'en_US',
    url: '/',
  },
  twitter: { card: 'summary_large_image', title, description: site.valueProposition },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: '/favicon.ico', sizes: '16x16 32x32 48x48' }, { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' }], apple: '/apple-icon.png' },
};

export const viewport: Viewport = {
  themeColor: '#0a1628',
  width: 'device-width',
  initialScale: 1,
};

const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': absoluteUrl('/#organization'),
  name: site.name,
  ...(site.legalName ? { legalName: site.legalName } : {}),
  url: site.url,
  logo: absoluteUrl('/brand/fossa-mark.png'),
  slogan: site.tagline,
  description: site.description,
  knowsAbout: [
    'Enterprise AI engineering', 'Retrieval-augmented generation', 'AI agents', 'Data engineering',
    'Machine learning', 'Decision intelligence', 'Intelligent automation', 'Industrial AI',
    'Predictive maintenance', 'Enterprise software engineering', 'MLOps', 'AI governance',
  ],
  ...(site.contact.email ? { email: site.contact.email } : {}),
  ...(socialLinks.length ? { sameAs: socialLinks.map((s) => s.href) } : {}),
};

const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: site.url,
  inLanguage: 'en',
  publisher: { '@id': absoluteUrl('/#organization') },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JS runs; content is visible without JS. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <Header />
        <main id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <Reveal />
        {process.env.NEXT_PUBLIC_CONCIERGE_ENABLED === 'true' && <ConciergeLauncher />}
        <CookieConsent />
        <Analytics />
        <VercelAnalytics />
      </body>
    </html>
  );
}
