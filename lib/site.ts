/**
 * Single source of truth for site-wide identity and canonical origin.
 *
 * PROVENANCE: every value below was extracted from the captured production
 * site — the `ProfessionalService` JSON-LD block and the GTM snippet in
 * `index.html`. Nothing here is invented (§54). Fields whose real value is
 * genuinely unknown are `null`, and both the UI and the structured data omit
 * them rather than rendering a placeholder.
 */

export const SITE_ORIGIN = "https://solynglobal.be";

export const SITE = {
  name: "Solyn Global",
  legalName: "Solyn Global",
  origin: SITE_ORIGIN,
  locale: "nl_BE",
  lang: "nl-BE",
  /** §8 — the one real geographic entity. Everything else is a service area. */
  primaryCity: "Tongeren",
  primaryRegion: "Limburg",
  country: "BE",
  countryName: "België",
  themeColor: "#1A1D23",
  logo: "/images/solyn-logo-a_z-gh_B.webp",
  ogImage: "/og-image.png",
} as const;

/**
 * Verified company facts, recovered from the live site's structured data.
 * `null` means "not present in the source and not known".
 */
export const COMPANY: {
  streetAddress: string | null;
  postalCode: string | null;
  city: string;
  region: string;
  country: string;
  phone: string | null;
  phoneDisplay: string | null;
  email: string | null;
  vatNumber: string | null;
  latitude: number | null;
  longitude: number | null;
  founderFirstName: string | null;
  languages: readonly string[];
} = {
  // Not published in the live structured data — locality-level only.
  streetAddress: null,
  postalCode: "3700",
  city: "Tongeren",
  region: "Limburg",
  country: "BE",
  phone: "+32485594555",
  phoneDisplay: "+32 485 59 45 55",
  email: "jason@solynglobal.be",
  vatNumber: null,
  latitude: 50.7803,
  longitude: 5.4648,
  founderFirstName: "Jason",
  languages: ["nl", "fr", "en"],
};

/**
 * §44 — the live site publishes `ProfessionalService`, which is a LocalBusiness
 * subtype and is legitimate without a street address because it carries a
 * locality, postal code and geo point. We preserve that exact type rather than
 * inventing a street address to justify a narrower one.
 */
export const ORGANIZATION_SCHEMA_TYPE = "ProfessionalService" as const;

/**
 * §8 — service areas. These are areas served, NOT offices. Preserved verbatim
 * from the live `areaServed` array. Never present any of these as a location.
 */
export const AREAS_SERVED: readonly { type: "City" | "AdministrativeArea"; name: string }[] = [
  { type: "City", name: "Tongeren" },
  { type: "City", name: "Bilzen" },
  { type: "City", name: "Hasselt" },
  { type: "City", name: "Hoeselt" },
  { type: "City", name: "Borgloon" },
  { type: "City", name: "Sint-Truiden" },
  { type: "AdministrativeArea", name: "Limburg" },
];

/**
 * §51 — "analytics disappear" is a listed failure condition. This is the real
 * container ID from the live site. It must survive the migration.
 */
export const GTM_CONTAINER_ID = "GTM-NCWXC847";

/**
 * §30 — network metrics must be computed from real data, never invented.
 * The consumer network has not launched, so there is nothing to report and the
 * site shows the qualitative statement instead of a fabricated number.
 */
export const NETWORK_METRICS: {
  connectedBusinesses: number | null;
  municipalities: number | null;
  responseRate24h: number | null;
  qualifiedLeadSampleSize: number;
} = {
  connectedBusinesses: null,
  municipalities: null,
  responseRate24h: null,
  qualifiedLeadSampleSize: 0,
};

/** A metric is only publishable above a meaningful sample size. */
export const MIN_METRIC_SAMPLE = 50;

export function canPublishNetworkMetrics(): boolean {
  return NETWORK_METRICS.qualifiedLeadSampleSize >= MIN_METRIC_SAMPLE;
}

/** §30 fallback copy, used until the sample size is meaningful. */
export const NETWORK_FALLBACK_COPY =
  "Een groeiend netwerk van lokale bedrijven doorheen Limburg.";
