import type { Metadata } from "next";
import { SITE, SITE_ORIGIN } from "../site";

/**
 * §37 / §38 — every indexable page declares server-visible metadata with an
 * explicit canonical. There is no default that silently applies the wrong one.
 */

export interface PageMetaInput {
  title: string;
  description: string;
  /** Root-relative path, e.g. "/seo-bureau". Always without a trailing slash. */
  path: string;
  /**
   * Set when this page must point its canonical at a DIFFERENT url — used for
   * the duplicate pairs that already exist in production (§ route-migration).
   */
  canonicalPath?: string;
  indexable?: boolean;
  ogImage?: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

/** Normalises a path into the single canonical form (§38). */
export function canonicalUrl(path: string): string {
  if (path === "/" || path === "") return `${SITE_ORIGIN}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  const trimmed = clean.length > 1 && clean.endsWith("/") ? clean.slice(0, -1) : clean;
  return `${SITE_ORIGIN}${trimmed.toLowerCase()}`;
}

export function buildMetadata(input: PageMetaInput): Metadata {
  const {
    title,
    description,
    path,
    canonicalPath,
    indexable = true,
    ogImage = SITE.ogImage,
    ogType = "website",
    publishedTime,
    modifiedTime,
  } = input;

  const canonical = canonicalUrl(canonicalPath ?? path);
  const absoluteImage = ogImage.startsWith("http") ? ogImage : `${SITE_ORIGIN}${ogImage}`;

  return {
    title,
    description,
    alternates: { canonical },
    robots: indexable
      ? {
          index: true,
          follow: true,
          "max-snippet": -1,
          "max-image-preview": "large",
          "max-video-preview": -1,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
          },
        }
      : { index: false, follow: true },
    openGraph: {
      type: ogType,
      url: canonical,
      siteName: SITE.name,
      locale: SITE.locale,
      title,
      description,
      images: [{ url: absoluteImage, width: 1200, height: 630, alt: `${SITE.name} — ${title}` }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImage],
    },
  };
}
