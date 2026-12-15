import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const csp = [
  "default-src 'self'",
  // 'unsafe-inline' is required by Next.js inline hydration scripts without a nonce setup.
  // challenges.cloudflare.com: Turnstile bot protection; plausible.io: optional analytics.
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://plausible.io https://browser.sentry-cdn.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob:",
  "connect-src 'self' https://vitals.vercel-insights.com https://plausible.io https://challenges.cloudflare.com https://*.ingest.sentry.io",
  "frame-src https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Allows the existing preview platform to embed the site.
  "frame-ancestors 'self' https://*.space-z.ai",
  "upgrade-insecure-requests",
].join("; ");

/** Retired URLs from the previous site → closest new destination (permanent). */
const legacyRedirects: [string, string][] = [
  ["/vision","/company/vision"], ["/mission","/company/vision"], ["/strategy","/company/vision"],
  ["/founder","/company#leadership"], ["/labs","/research"], ["/labs/:slug","/research/:slug"],
  ["/platforms","/products"], ["/platforms/central-brain","/products/central-brain"],
  ["/ventures","/ecosystem/ventures"], ["/infrastructure","/ecosystem/infrastructure"],
  ["/security","/technologies/security"], ["/partners","/offers#partner-title"],
  ["/privacy","/legal/privacy"], ["/terms","/legal/terms"],
  ["/concierge", "/ai-concierge"], ["/fr/concierge", "/fr/ai-concierge"],
  ["/about", "/company"],
  ["/team/:slug*", "/company#leadership"],
  ["/careers", "/company/careers"],
  ["/services", "/capabilities"],
  ["/blog", "/insights"],
  ["/blog/:slug*", "/insights"],
  ["/resources", "/insights"],
  ["/case-studies", "/products-labs#demonstrations"],
  ["/case-studies/:slug*", "/products-labs#demonstrations"],
  ["/book-consultation", "/contact"],
];

const nextConfig: NextConfig = {
  output: "standalone",
  // npm run dev:owner keeps its own folder, so it can run beside another local server.
  distDir: process.env.JABADY_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
