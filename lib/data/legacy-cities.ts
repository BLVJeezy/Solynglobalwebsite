import raw from "./legacy-cities.json";

/**
 * The webdesign city cluster's real content, extracted from the production
 * bundle of the live site and preserved verbatim.
 *
 * §5 — this is the site's strongest existing SEO asset (§1). Every h1,
 * metaTitle, metaDescription, intro, localContext and per-city FAQ below is the
 * text Google has already crawled and ranked. It is data, not decoration, and
 * must not be rewritten during a redesign (invariant 7: a page may look
 * completely different while keeping its route AND its ranking content).
 */

export interface LegacyCity {
  name: string;
  region: string;
  lang: string;
  /** The full legacy route slug, e.g. "webdesign-tongeren". */
  slug: string;
  geoLat: number;
  geoLng: number;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  localContext?: string;
  nearbyTowns: string[];
  extraFAQ?: Array<{ q: string; a: string }>;
}

export const LEGACY_CITIES = raw as Record<string, LegacyCity>;

/** Route slug ("webdesign-tongeren") → city record. */
export function getCityBySlug(slug: string): LegacyCity | undefined {
  return Object.values(LEGACY_CITIES).find((c) => c.slug === slug);
}

export function getCityByKey(key: string): LegacyCity | undefined {
  return LEGACY_CITIES[key];
}

export function allCities(): LegacyCity[] {
  return Object.values(LEGACY_CITIES);
}

/** Every legacy webdesign route path, derived from the preserved content. */
export function allCityPaths(): string[] {
  return allCities().map((c) => `/${c.slug}`);
}
