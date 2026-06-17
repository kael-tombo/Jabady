import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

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
  title: "Jabady Consulting — AI, Automation & Digital Transformation",
  description:
    "We help companies transform operations using AI, automation, data, and modern software systems. Build intelligent systems that automate your business.",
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
  ],
  authors: [{ name: "Jabady Consulting" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Jabady Consulting — AI, Automation & Digital Transformation",
    description:
      "Build intelligent systems that automate your business. End-to-end digital transformation for SMEs and enterprises.",
    siteName: "Jabady Consulting",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jabady Consulting — AI, Automation & Digital Transformation",
    description:
      "Build intelligent systems that automate your business.",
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
        {children}
        <Toaster />
      </body>
    </html>
  );
}
