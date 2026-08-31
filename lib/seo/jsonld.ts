import {
  AREAS_SERVED,
  COMPANY,
  ORGANIZATION_SCHEMA_TYPE,
  SITE,
  SITE_ORIGIN,
} from "../site";
import { canonicalUrl } from "./metadata";

/**
 * §44 — JSON-LD only where truthful, and only representing visible content.
 *
 * Every builder below omits fields whose source value is null rather than
 * emitting an empty string. An invented address or phone number in structured
 * data is both a §51 failure condition and a Google policy violation.
 */

type Json = Record<string, unknown>;

/** Drops null/undefined/empty-array values so no hollow properties are emitted. */
function compact(obj: Json): Json {
  const out: Json = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === null || v === undefined) continue;
    if (Array.isArray(v) && v.length === 0) continue;
    out[k] = v;
  }
  return out;
}

export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

/**
 * Preserves the live site's `ProfessionalService` entity, including its real
 * contact points and declared service areas.
 */
export function organizationSchema(): Json {
  const address = compact({
    "@type": "PostalAddress",
    streetAddress: COMPANY.streetAddress,
    addressLocality: COMPANY.city,
    addressRegion: COMPANY.region,
    postalCode: COMPANY.postalCode,
    addressCountry: COMPANY.country,
  });

  const geo =
    COMPANY.latitude !== null && COMPANY.longitude !== null
      ? {
          "@type": "GeoCoordinates",
          latitude: COMPANY.latitude,
          longitude: COMPANY.longitude,
        }
      : null;

  return compact({
    "@context": "https://schema.org",
    "@type": ORGANIZATION_SCHEMA_TYPE,
    "@id": ORGANIZATION_ID,
    name: SITE.name,
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}${SITE.logo}`,
    image: `${SITE_ORIGIN}${SITE.ogImage}`,
    description:
      "Solyn Global is het SEO en webdesign bureau voor KMO's en zelfstandigen in Tongeren, Bilzen, Hoeselt en heel Limburg.",
    email: COMPANY.email,
    telephone: COMPANY.phone,
    vatID: COMPANY.vatNumber,
    address,
    geo,
    areaServed: AREAS_SERVED.map((a) => ({ "@type": a.type, name: a.name })),
    serviceType: ["Webdesign", "Lokale SEO", "Google Bedrijfsprofiel optimalisatie"],
    knowsLanguage: [...COMPANY.languages],
    inLanguage: "nl",
  });
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    url: `${SITE_ORIGIN}/`,
    inLanguage: SITE.lang,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/** §40 — BreadcrumbList mirroring the visible breadcrumb trail exactly. */
export function breadcrumbSchema(crumbs: Crumb[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: canonicalUrl(c.path),
    })),
  };
}

export interface ServiceSchemaInput {
  name: string;
  description: string;
  path: string;
  areaName?: string;
  areaType?: "City" | "AdministrativeArea";
}

export function serviceSchema(input: ServiceSchemaInput): Json {
  return compact({
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: canonicalUrl(input.path),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: input.areaName
      ? { "@type": input.areaType ?? "City", name: input.areaName }
      : null,
    inLanguage: "nl",
  });
}

export interface FaqEntry {
  q: string;
  a: string;
}

/**
 * §44 — FAQPage is only emitted when the same questions and answers are
 * rendered visibly on the page. Callers pass the exact array they render.
 */
export function faqSchema(entries: FaqEntry[]): Json | null {
  if (entries.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((e) => ({
      "@type": "Question",
      name: e.q,
      acceptedAnswer: { "@type": "Answer", text: e.a },
    })),
  };
}

export interface ArticleSchemaInput {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
}

export function articleSchema(input: ArticleSchemaInput): Json {
  return compact({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    url: canonicalUrl(input.path),
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "nl",
  });
}
