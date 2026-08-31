import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/site";

/**
 * §42 — public SEO content is fully crawlable. CSS, JavaScript and images are
 * deliberately NOT blocked, because Google needs them to render the page.
 *
 * Only genuinely private application surfaces and transactional endpoints are
 * disallowed. Note that these paths are also `noindex` at the page level —
 * robots.txt prevents the crawl, the meta tag prevents indexing if a URL is
 * discovered through a link. The two are complementary, not redundant.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/",
          "/login",
          "/reset-password",
          "/unsubscribe",
          "/api/",
          // Post-conversion pages: they exist for tracking, not for search.
          "/thank-you",
          "/bedankt",
        ],
      },
    ],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    host: SITE_ORIGIN,
  };
}
