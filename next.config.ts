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
   * §5 / §7 — only TWO redirects exist, and neither is a new decision.
   *
   * Both paths already redirect in production, but as CLIENT-SIDE React Router
   * `<Navigate>` calls, which a crawler never sees: Googlebot receives a 200
   * with an empty shell. Promoting them to real 301s preserves the exact
   * behaviour users already get while making it legible to search engines.
   *
   * Every other legacy route is served at its original path with a 200.
   * Do not add to this list without crawl data justifying the loss.
   */
  async redirects() {
    return [
      // `statusCode: 301` rather than `permanent: true` — the latter emits a
      // 308. Google treats them alike, but the migration map specifies 301 and
      // plenty of log analysers and legacy tooling still special-case it.
      //
      // Production: {path:"/about", element:<Navigate to="/" replace/>}
      { source: "/about", destination: "/", statusCode: 301 },
      // Production: {path:"/pricing", element:<Navigate to="/apply" replace/>}
      { source: "/pricing", destination: "/apply", statusCode: 301 },
    ];
  },
};

export default nextConfig;
