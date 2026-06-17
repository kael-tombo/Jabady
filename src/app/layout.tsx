import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import CustomCursor from "@/components/jabady/CustomCursor";
import EnvironmentalSystem from "@/components/jabady/EnvironmentalSystem";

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
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Jabady Consulting — AI, Automation & Digital Transformation",
    description:
      "Build intelligent systems that automate your business. End-to-end digital transformation for SMEs and enterprises. 40-70% cost reduction.",
    siteName: "Jabady Consulting",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jabady Consulting — AI, Automation & Digital Transformation",
    description:
      "Build intelligent systems that automate your business. AI, automation, and digital transformation consulting.",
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
        <EnvironmentalSystem />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
