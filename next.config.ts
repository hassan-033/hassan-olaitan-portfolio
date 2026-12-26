import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const hasSiteUrl = Boolean(
  process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL,
);
if (process.argv.includes("build") && !hasSiteUrl) {
  console.warn(
    "\n[site] No production URL configured. Set NEXT_PUBLIC_SITE_URL (or deploy on Vercel with a production domain). " +
      "Until then the sitemap is empty and canonical and Open Graph URLs are not absolute.\n",
  );
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
