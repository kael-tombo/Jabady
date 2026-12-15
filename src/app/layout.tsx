import LocaleFooter from '@/components/site/LocaleFooter';
import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import Reveal from '@/components/site/Reveal';
import JsonLd from '@/components/site/JsonLd';
import CookieConsent from '@/components/jabady/CookieConsent';
import Analytics from '@/components/jabady/Analytics';
import ConciergeLauncher from '@/components/concierge/ConciergeLauncher';
import { site, socialLinks, absoluteUrl } from '@/config/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono', display: 'swap' });

const title = `${site.brandName} — ${site.tagline.replace(/\.$/, '')}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: `${site.valueProposition} Born in Madagascar. Built for the world.`,
  applicationName: site.brandName,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.brandName,
    title,
    description: site.valueProposition,
    locale: 'en_US',
    url: '/',
  },
  twitter: { card: 'summary_large_image', title, description: site.valueProposition },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: '/favicon.ico', sizes: '16x16 32x32 48x48' }, { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' }, { url: '/favicon.svg', type: 'image/svg+xml' }], apple: '/apple-icon.png' },
};

export const viewport: Viewport = {
  themeColor: '#081426',
  width: 'device-width',
  initialScale: 1,
};

const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': absoluteUrl('/#organization'),
  name: site.brandName,
  alternateName: site.name,
  ...(site.legalName ? { legalName: site.legalName } : {}),
  url: site.url,
  logo: absoluteUrl('/icon-512.png'),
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
  name: site.brandName,
  alternateName: site.name,
  url: site.url,
  inLanguage: ['en', 'fr'],
  publisher: { '@id': absoluteUrl('/#organization') },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* Enables scroll-reveal styles only when JS runs; content is visible without JS. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <Header />
        <main id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <LocaleFooter><Footer /></LocaleFooter>
        <Reveal />
        {process.env.NEXT_PUBLIC_CONCIERGE_ENABLED === 'true' && <ConciergeLauncher />}
        <CookieConsent />
        <Analytics />

      </body>
    </html>
  );
}
