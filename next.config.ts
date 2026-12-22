import type { NextConfig } from "next";

const securityHeaders = [
  // Limits framing, base URLs, form targets and plugins; scripts and styles are not restricted.
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Products are listed in the lab index; there is no separate /products page.
      { source: "/products", destination: "/lab", permanent: false },
      // IL-001 was renamed from Sinyra to Radar (AI Ürün Radarı).
      { source: "/products/sinyra", destination: "/products/radar", permanent: true },
      // Serve one canonical host: send Vercel's production aliases to the custom domain.
      // Per-deployment and branch preview URLs are left alone.
      {
        source: "/:path*",
        has: [{ type: "host", value: "ilyntlabs-web(-bilalabics-projects)?\\.vercel\\.app" }],
        destination: "https://ilyntlabs.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
