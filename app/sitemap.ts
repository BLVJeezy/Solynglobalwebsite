import type { MetadataRoute } from "next";
import { KNOWLEDGE_ARTICLES } from "@/lib/data/knowledge";
import { publishedPairs } from "@/lib/data/publication";
import { indexableServices } from "@/lib/data/services";
import { sitemapEligible } from "@/lib/seo/route-migration";
import { canonicalUrl } from "@/lib/seo/metadata";
import { SITE_ORIGIN } from "@/lib/site";

/**
 * §41 — the sitemap.
 *
 * A URL is included ONLY when it satisfies all three conditions:
 *   status === 200 && indexable === true && canonical === self
 *
 * `sitemapEligible()` enforces exactly that against the migration map, so a
 * redirect can never leak in and a canonicalised duplicate (/realisaties,
 * /apply) is excluded automatically. The marketplace URLs come from the
 * publication allowlist, so an unpublished service/location pair is impossible
 * to list.
 *
 * The site is currently well under the 50,000-URL limit, so a single sitemap is
 * correct. The sub-sitemap split described in §41 becomes worthwhile once the
 * marketplace expansion grows; the derived sets below are already separated so
 * that split is a mechanical change.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // 1. Legacy + core routes, filtered through the migration contract.
  const pages: MetadataRoute.Sitemap = sitemapEligible().map((route) => ({
    url: route.canonical,
    lastModified: now,
    changeFrequency: route.oldPath === "/" ? "weekly" : "monthly",
    priority: priorityFor(route.oldPath),
  }));

  // 2. New surfaces introduced by this build.
  const newSurfaces: MetadataRoute.Sitemap = [
    "/bedrijf-zoeken",
    "/leads",
    "/kennisbank",
    "/diensten",
    "/werkwijze",
    "/over-solyn",
    "/contact",
  ].map((path) => ({
    url: canonicalUrl(path),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // 3. Marketplace service hubs.
  const services: MetadataRoute.Sitemap = indexableServices().map((s) => ({
    url: canonicalUrl(`/${s.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // 4. Service + location pages — only the explicitly published pairs (§34).
  const serviceLocations: MetadataRoute.Sitemap = publishedPairs().map((p) => ({
    url: canonicalUrl(`/${p.service.slug}/${p.location.slug}`),
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly" as const,
    // §8 — the primary city carries the strongest local signal.
    priority: p.location.level === 1 ? 0.8 : 0.6,
  }));

  // 5. Knowledge layer.
  const articles: MetadataRoute.Sitemap = KNOWLEDGE_ARTICLES.map((a) => ({
    url: canonicalUrl(`/kennisbank/${a.slug}`),
    lastModified: new Date(a.updatedAt),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  const all = [...pages, ...newSurfaces, ...services, ...serviceLocations, ...articles];

  // Defensive: guarantee no duplicate URL and no non-origin URL ever ships.
  const seen = new Set<string>();
  return all.filter((entry) => {
    if (!entry.url.startsWith(SITE_ORIGIN)) return false;
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}

function priorityFor(path: string): number {
  if (path === "/") return 1;
  // §43 — the post-launch inspection priorities.
  if (["/webdesign-tongeren", "/seo-bureau", "/website-laten-maken"].includes(path)) return 0.9;
  if (path.startsWith("/webdesign-")) return 0.8;
  return 0.6;
}
