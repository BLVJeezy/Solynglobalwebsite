import type { NextConfig } from "next";

/**
 * Canonicalisation is enforced at the framework level (spec §38).
 *
 * trailingSlash:false — one canonical form per URL. Next.js issues a 308 from
 * `/foo/` to `/foo`, so the slashed variant can never become a second
 * indexable entity.
 *
 * Host canonicalisation (http→https, www→non-www) is a platform concern and is
 * configured in `vercel.json`, because it must happen before the request ever
 * reaches the application.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },

  /**
   * §5 / §7: no legacy route is redirected. Every known historical URL is
   * served at its original path with a 200. This array is intentionally empty
   * and must stay empty unless a redirect is justified by crawl data.
   */
  async redirects() {
    return [];
  },
};

export default nextConfig;
