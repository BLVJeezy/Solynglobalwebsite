import { getLocation, type Location } from "./locations";
import { getService, indexableServices, type Service } from "./services";

/**
 * §33 / §34 — DOORWAY PAGE PREVENTION.
 *
 * The existence of a service record and a location record does NOT create an
 * indexable page. Publishing is an explicit, human decision recorded here.
 *
 * A service/location page is published only when all four conditions hold:
 *
 *   serviceActuallyAvailable && meaningfulSearchIntent &&
 *   sufficientUsefulContent && realMatchingCapability
 *
 * The binding constraint today is the last one. Solyn's consumer network has
 * no connected businesses yet (see NETWORK_METRICS — deliberately null, not
 * faked). Publishing "loodgieter Hasselt" while no plumber can be matched
 * there would be exactly the doorway page §34 forbids, and would put thin
 * pages in front of Google before they can convert.
 *
 * So the initial published set is Tongeren only: the LEVEL 1 city, the real
 * Google Business Profile location, where Solyn's own proximity authority is
 * strongest (§8, §9).
 *
 * TO EXPAND: add entries to PUBLISHED_SERVICE_LOCATIONS below as real provider
 * coverage appears, guided by Search Console data (§53). That is the only
 * change required — the pages, sitemap, breadcrumbs and internal links all
 * follow from this list automatically.
 */

export interface PublishedPair {
  serviceId: string;
  locationId: string;
  /** ISO date the pair was approved for indexing. Drives sitemap lastmod. */
  publishedAt: string;
}

const TONGEREN_LAUNCH = "2026-08-30";

/**
 * The controlled first expansion (§53): 10 commercially valuable services,
 * one market. Deliberately NOT 10 × 8.
 */
export const PUBLISHED_SERVICE_LOCATIONS: readonly PublishedPair[] = [
  { serviceId: "loodgieter", locationId: "tongeren", publishedAt: TONGEREN_LAUNCH },
  { serviceId: "elektricien", locationId: "tongeren", publishedAt: TONGEREN_LAUNCH },
  { serviceId: "dakwerker", locationId: "tongeren", publishedAt: TONGEREN_LAUNCH },
  { serviceId: "schilder", locationId: "tongeren", publishedAt: TONGEREN_LAUNCH },
  { serviceId: "tuinwerken", locationId: "tongeren", publishedAt: TONGEREN_LAUNCH },
  { serviceId: "ontstoppingsdienst", locationId: "tongeren", publishedAt: TONGEREN_LAUNCH },
  { serviceId: "schoonmaak", locationId: "tongeren", publishedAt: TONGEREN_LAUNCH },
  { serviceId: "garage", locationId: "tongeren", publishedAt: TONGEREN_LAUNCH },
  { serviceId: "car-detailing", locationId: "tongeren", publishedAt: TONGEREN_LAUNCH },
  { serviceId: "kapper", locationId: "tongeren", publishedAt: TONGEREN_LAUNCH },
] as const;

export interface ResolvedPair {
  service: Service;
  location: Location;
  publishedAt: string;
}

/** Every published pair, resolved to full records. Skips dangling ids. */
export function publishedPairs(): ResolvedPair[] {
  const out: ResolvedPair[] = [];
  for (const pair of PUBLISHED_SERVICE_LOCATIONS) {
    const service = getService(serviceSlugFor(pair.serviceId));
    const location = getLocation(pair.locationId);
    if (!service || !location) continue;
    if (!service.active || !service.seoEnabled) continue;
    if (!location.active || !location.seoEnabled) continue;
    out.push({ service, location, publishedAt: pair.publishedAt });
  }
  return out;
}

/**
 * Service ids and slugs differ in one case (`tuinwerken` → `tuinaanleg`), so
 * resolve through the id rather than assuming they match.
 */
function serviceSlugFor(serviceId: string): string {
  const match = indexableServices().find((s) => s.id === serviceId);
  return match ? match.slug : serviceId;
}

/** Is this exact service/location combination approved for indexing? */
export function isPairPublished(serviceSlug: string, locationSlug: string): boolean {
  return publishedPairs().some(
    (p) => p.service.slug === serviceSlug && p.location.slug === locationSlug,
  );
}

export function findPair(
  serviceSlug: string,
  locationSlug: string,
): ResolvedPair | undefined {
  return publishedPairs().find(
    (p) => p.service.slug === serviceSlug && p.location.slug === locationSlug,
  );
}

/** Published locations for one service — powers the "regions" section. */
export function publishedLocationsForService(serviceSlug: string): Location[] {
  return publishedPairs()
    .filter((p) => p.service.slug === serviceSlug)
    .map((p) => p.location);
}

/**
 * §32 — reserved root slugs. A service slug can never collide with a legacy
 * route, because legacy routes are real static segments in the App Router and
 * would silently shadow (or be shadowed by) the dynamic marketplace segment.
 * `scripts/audit-routes.ts` asserts this holds.
 */
export const RESERVED_ROOT_SLUGS: readonly string[] = [
  "seo-bureau", "webdesign-bureau", "website-laten-maken", "creation-site-web",
  "web-development-company", "mvp-development", "maatwerk-software",
  "startup-website", "portfolio", "showcase", "realisaties", "book", "apply",
  "pricing", "about", "privacy", "terms", "thank-you", "bedankt", "unsubscribe",
  "login", "reset-password", "admin", "debug-test", "bedrijf-zoeken", "aanvraag",
  "leads", "kennisbank", "diensten", "contact", "werkwijze", "over-solyn",
  "api", "sitemap.xml", "robots.txt", "_next",
];
