import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import CustomCursor from "@/components/jabady/CustomCursor";
import ScrollProgress from "@/components/jabady/ScrollProgress";
import Analytics from "@/components/jabady/Analytics";
import CookieBanner from "@/components/jabady/CookieConsent";
import PageTransition from "@/components/jabady/PageTransition";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { Toaster as SonnerToaster } from "sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Jabady Consulting — AI, Automation & Digital Transformation",
    template: "%s | Jabady Consulting",
  },
  description:
    "We help companies transform operations using AI, automation, data, and modern software systems. Build intelligent systems that automate your business. 40-70% cost reduction. 3-5x productivity gains.",
  keywords: [
    "AI consulting",
    "automation",
    "digital transformation",
    "business intelligence",
    "machine learning",
    "data engineering",
    "software engineering",
    "SaaS platforms",
    "DevOps",
    "workflow automation",
    "Jabady Consulting",
    "AI automation",
    "n8n automation",
    "generative AI",
    "predictive analytics",
    "cloud infrastructure",
    "business automation Africa",
  ],
  authors: [{ name: "Jabady Consulting" }],
  creator: "Jabady Consulting",
  publisher: "Jabady Consulting",
  metadataBase: new URL("https://jabady.com"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Jabady Consulting — AI, Automation & Digital Transformation",
    description:
      "Build intelligent systems that automate your business. End-to-end digital transformation for SMEs and enterprises. 40-70% cost reduction.",
    siteName: "Jabady Consulting",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Jabady Consulting — AI, Automation & Digital Transformation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jabady Consulting — AI, Automation & Digital Transformation",
    description:
      "Build intelligent systems that automate your business. AI, automation, and digital transformation consulting.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F6F1" },
    { media: "(prefers-color-scheme: dark)", color: "#0D3B2E" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${geistMono.variable} antialiased bg-background text-foreground font-sans`}
      >
        <CustomCursor />
        <ScrollProgress />
        <PageTransition>{children}</PageTransition>
        <Toaster />
        <SonnerToaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#0D3B2E',
              color: 'white',
              border: '1px solid rgba(245, 166, 35, 0.2)',
              borderRadius: '0.75rem',
            },
          }}
        />
        <CookieBanner />
        <Analytics />
        <VercelAnalytics />
      </body>
    </html>
  );
}
