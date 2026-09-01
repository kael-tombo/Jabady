import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const csp = [
  "default-src 'self'",
  // Allow inline scripts/styles for Next.js hydration & inlined CSS
  "script-src 'self' 'unsafe-inline' https://cal.com https://calendly.com https://plausible.io",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' https:",
  // connect-src includes Vercel Analytics, Plausible, Sentry, Cal.com
  "connect-src 'self' https://vitals.vercel-insights.com https://plausible.io https://cal.com https://calendly.com https://*.sentry.io wss:",
  "frame-src 'self' https://cal.com https://calendly.com https://www.youtube.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Allow the preview platform (space-z.ai) to embed this site in an iframe
  "frame-ancestors 'self' https://*.space-z.ai",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  // Allow next/image to serve our locally-authored SVG placeholders (team
  // headshots, blog hero images, case-study cards). SVGs in /public are
  // first-party assets authored in this repo, so the XSS risk that this
  // flag guards against does not apply. CSP + sandbox below add defense
  // in depth for any future user-supplied SVGs.
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // X-Frame-Options removed — using CSP frame-ancestors instead (modern spec).
          // Keeping X-Frame-Options would block the space-z.ai preview iframe.
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(self), interest-cohort=()",
          },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
