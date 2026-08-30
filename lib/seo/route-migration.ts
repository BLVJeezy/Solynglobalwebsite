/**
 * §5 / §6 — THE MIGRATION CONTRACT.
 *
 * This map was NOT copied from the specification. It was reverse-engineered from
 * the production React Router table inside the shipped bundle
 * (`index-cJqOAA3e.js`) of the captured live site. The specification's §6 list
 * turned out to be the site's FOOTER navigation, not its route table: it named
 * 18 paths, while production actually serves 43.
 *
 * Every path below is a real production route. Nothing here is speculative, and
 * nothing is renamed for aesthetics (§5).
 *
 * The 18 paths the spec did not know about are marked `discovered: true`. Most
 * of them are webdesign city pages outside Limburg — i.e. live SEO surface that
 * a spec-driven rebuild would have silently deleted.
 */

export type MigrationDecision = "KEEP" | "REDIRECT_301" | "REMOVE";

export interface RouteMigration {
  oldPath: string;
  decision: MigrationDecision;
  /** Only set when decision is REDIRECT_301. */
  target?: string;
  primaryIntent: string;
  /** Absolute canonical URL this path should declare. */
  canonical: string;
  /** Whether the page should be indexable and appear in the sitemap. */
  indexable: boolean;
  /** True when the route was absent from specification §6. */
  discovered?: boolean;
  notes?: string;
}

const O = "https://solynglobal.be";

export const ROUTE_MIGRATIONS: readonly RouteMigration[] = [
  // ── Core ────────────────────────────────────────────────────────────────
  {
    oldPath: "/",
    decision: "KEEP",
    primaryIntent: "brand + webdesign/SEO Limburg",
    canonical: `${O}/`,
    indexable: true,
  },

  // ── Commercial service pages ────────────────────────────────────────────
  {
    oldPath: "/seo-bureau",
    decision: "KEEP",
    primaryIntent: "SEO bureau Limburg (commercial hub, §11)",
    canonical: `${O}/seo-bureau`,
    indexable: true,
    notes: "Owns the 'SEO bureau' intent. No competing /seo page may be created (invariant 3).",
  },
  {
    oldPath: "/webdesign-bureau",
    decision: "KEEP",
    primaryIntent: "webdesign bureau (generic, non-geographic)",
    canonical: `${O}/webdesign-bureau`,
    indexable: true,
    discovered: true,
    notes: "Generic cluster head for the webdesign city pages.",
  },
  {
    oldPath: "/website-laten-maken",
    decision: "KEEP",
    primaryIntent: "website laten maken (NL, highest commercial volume)",
    canonical: `${O}/website-laten-maken`,
    indexable: true,
  },
  {
    oldPath: "/creation-site-web",
    decision: "KEEP",
    primaryIntent: "création site web (FR-language variant)",
    canonical: `${O}/creation-site-web`,
    indexable: true,
    notes: "French-language sibling of /website-laten-maken. Distinct language, not a duplicate.",
  },
  {
    oldPath: "/web-development-company",
    decision: "KEEP",
    primaryIntent: "web development company (EN-language variant)",
    canonical: `${O}/web-development-company`,
    indexable: true,
    discovered: true,
    notes: "English-language sibling. Distinct language, not a duplicate.",
  },
  {
    oldPath: "/mvp-development",
    decision: "KEEP",
    primaryIntent: "MVP development for startups",
    canonical: `${O}/mvp-development`,
    indexable: true,
  },
  {
    oldPath: "/maatwerk-software",
    decision: "KEEP",
    primaryIntent: "custom software development",
    canonical: `${O}/maatwerk-software`,
    indexable: true,
  },
  {
    oldPath: "/startup-website",
    decision: "KEEP",
    primaryIntent: "startup website",
    canonical: `${O}/startup-website`,
    indexable: true,
  },

  // ── Webdesign city cluster (§10) ────────────────────────────────────────
  // Limburg core — the strongest asset on the site.
  {
    oldPath: "/webdesign-tongeren",
    decision: "KEEP",
    primaryIntent: "webdesign Tongeren (PRIMARY local entity, §8)",
    canonical: `${O}/webdesign-tongeren`,
    indexable: true,
    notes: "Highest-priority local page. GBP city.",
  },
  {
    oldPath: "/webdesign-bilzen",
    decision: "KEEP",
    primaryIntent: "webdesign Bilzen",
    canonical: `${O}/webdesign-bilzen`,
    indexable: true,
  },
  {
    oldPath: "/webdesign-borgloon",
    decision: "KEEP",
    primaryIntent: "webdesign Borgloon",
    canonical: `${O}/webdesign-borgloon`,
    indexable: true,
  },
  {
    oldPath: "/webdesign-riemst",
    decision: "KEEP",
    primaryIntent: "webdesign Riemst",
    canonical: `${O}/webdesign-riemst`,
    indexable: true,
  },
  {
    oldPath: "/webdesign-hoeselt",
    decision: "KEEP",
    primaryIntent: "webdesign Hoeselt",
    canonical: `${O}/webdesign-hoeselt`,
    indexable: true,
    discovered: true,
  },
  {
    oldPath: "/webdesign-sint-truiden",
    decision: "KEEP",
    primaryIntent: "webdesign Sint-Truiden",
    canonical: `${O}/webdesign-sint-truiden`,
    indexable: true,
  },
  {
    oldPath: "/webdesign-hasselt",
    decision: "KEEP",
    primaryIntent: "webdesign Hasselt",
    canonical: `${O}/webdesign-hasselt`,
    indexable: true,
  },
  {
    oldPath: "/webdesign-zuid-limburg",
    decision: "KEEP",
    primaryIntent: "webdesign Zuid-Limburg (sub-region)",
    canonical: `${O}/webdesign-zuid-limburg`,
    indexable: true,
    notes: "Has its own bespoke component in production, not the shared city template.",
  },
  {
    oldPath: "/webdesign-limburg",
    decision: "KEEP",
    primaryIntent: "webdesign Limburg (province-level)",
    canonical: `${O}/webdesign-limburg`,
    indexable: true,
    discovered: true,
  },
  // Outside Limburg — real live pages the spec omitted entirely.
  {
    oldPath: "/webdesign-brussel",
    decision: "KEEP",
    primaryIntent: "webdesign Brussel",
    canonical: `${O}/webdesign-brussel`,
    indexable: true,
  },
  {
    oldPath: "/webdesign-antwerpen",
    decision: "KEEP",
    primaryIntent: "webdesign Antwerpen",
    canonical: `${O}/webdesign-antwerpen`,
    indexable: true,
    discovered: true,
  },
  {
    oldPath: "/webdesign-gent",
    decision: "KEEP",
    primaryIntent: "webdesign Gent",
    canonical: `${O}/webdesign-gent`,
    indexable: true,
    discovered: true,
  },
  {
    oldPath: "/webdesign-leuven",
    decision: "KEEP",
    primaryIntent: "webdesign Leuven",
    canonical: `${O}/webdesign-leuven`,
    indexable: true,
    discovered: true,
  },
  {
    oldPath: "/webdesign-mechelen",
    decision: "KEEP",
    primaryIntent: "webdesign Mechelen",
    canonical: `${O}/webdesign-mechelen`,
    indexable: true,
    discovered: true,
  },
  {
    oldPath: "/webdesign-luik",
    decision: "KEEP",
    primaryIntent: "webdesign Luik / Liège",
    canonical: `${O}/webdesign-luik`,
    indexable: true,
    discovered: true,
  },
  {
    oldPath: "/webdesign-namen",
    decision: "KEEP",
    primaryIntent: "webdesign Namen / Namur",
    canonical: `${O}/webdesign-namen`,
    indexable: true,
    discovered: true,
  },
  {
    oldPath: "/webdesign-belgie",
    decision: "KEEP",
    primaryIntent: "webdesign België (national)",
    canonical: `${O}/webdesign-belgie`,
    indexable: true,
    discovered: true,
  },

  // ── Portfolio / proof ───────────────────────────────────────────────────
  {
    oldPath: "/portfolio",
    decision: "KEEP",
    primaryIntent: "portfolio / proof of work",
    canonical: `${O}/portfolio`,
    indexable: true,
  },
  {
    oldPath: "/showcase",
    decision: "KEEP",
    primaryIntent: "showcase / realisations",
    canonical: `${O}/showcase`,
    indexable: true,
    discovered: true,
    notes:
      "Production renders the SAME component for /showcase and /realisaties. " +
      "Invariant 3 violation already live. /showcase is the canonical of the pair.",
  },
  {
    oldPath: "/realisaties",
    decision: "KEEP",
    primaryIntent: "showcase / realisations (NL alias)",
    canonical: `${O}/showcase`,
    indexable: false,
    discovered: true,
    notes:
      "KEPT at 200 so no equity or link is lost, but declares /showcase as canonical " +
      "and is excluded from the sitemap. Resolves the duplicate without a redirect.",
  },

  // ── Conversion surfaces ─────────────────────────────────────────────────
  {
    oldPath: "/book",
    decision: "KEEP",
    primaryIntent: "book a free audit / consultation",
    canonical: `${O}/book`,
    indexable: true,
  },
  {
    oldPath: "/apply",
    decision: "KEEP",
    primaryIntent: "application form (same component as /book in production)",
    canonical: `${O}/book`,
    indexable: false,
    discovered: true,
    notes:
      "Production renders the same component as /book. /pricing already redirects here, " +
      "so the path must keep resolving. Canonicalised to /book, excluded from sitemap.",
  },
  {
    oldPath: "/pricing",
    decision: "REDIRECT_301",
    target: "/apply",
    primaryIntent: "pricing",
    canonical: `${O}/book`,
    indexable: false,
    discovered: true,
    notes:
      "Already a client-side redirect to /apply in production. Promoted to a real " +
      "server-side 301 — a client-side redirect is invisible to crawlers.",
  },
  {
    oldPath: "/about",
    decision: "REDIRECT_301",
    target: "/",
    primaryIntent: "about the company",
    canonical: `${O}/`,
    indexable: false,
    discovered: true,
    notes:
      "Already redirects to / in production. Promoted to a server-side 301 to match " +
      "existing behaviour exactly. Not a new decision — preserving the live one.",
  },

  // ── Post-conversion ─────────────────────────────────────────────────────
  {
    oldPath: "/thank-you",
    decision: "KEEP",
    primaryIntent: "post-submission confirmation",
    canonical: `${O}/thank-you`,
    indexable: false,
    discovered: true,
    notes: "Conversion tracking fires here. Must keep working. Never indexable.",
  },
  {
    oldPath: "/bedankt",
    decision: "KEEP",
    primaryIntent: "post-submission confirmation (NL alias)",
    canonical: `${O}/thank-you`,
    indexable: false,
    discovered: true,
  },

  // ── Legal ───────────────────────────────────────────────────────────────
  {
    oldPath: "/privacy",
    decision: "KEEP",
    primaryIntent: "privacy policy",
    canonical: `${O}/privacy`,
    indexable: true,
  },
  {
    oldPath: "/terms",
    decision: "KEEP",
    primaryIntent: "terms and conditions",
    canonical: `${O}/terms`,
    indexable: true,
  },
  {
    oldPath: "/unsubscribe",
    decision: "KEEP",
    primaryIntent: "email unsubscribe handler",
    canonical: `${O}/unsubscribe`,
    indexable: false,
    discovered: true,
    notes: "Transactional. Must keep resolving for existing email footers.",
  },

  // ── Private application surface (§42: block, do not index) ──────────────
  {
    oldPath: "/login",
    decision: "KEEP",
    primaryIntent: "authentication",
    canonical: `${O}/login`,
    indexable: false,
    discovered: true,
  },
  {
    oldPath: "/reset-password",
    decision: "KEEP",
    primaryIntent: "authentication",
    canonical: `${O}/reset-password`,
    indexable: false,
    discovered: true,
  },
  {
    oldPath: "/admin",
    decision: "KEEP",
    primaryIntent: "internal dashboard",
    canonical: `${O}/admin`,
    indexable: false,
    discovered: true,
  },
  {
    oldPath: "/admin/analytics",
    decision: "KEEP",
    primaryIntent: "internal analytics dashboard",
    canonical: `${O}/admin/analytics`,
    indexable: false,
    discovered: true,
  },

  // ── Removed ─────────────────────────────────────────────────────────────
  {
    oldPath: "/debug-test",
    decision: "REMOVE",
    primaryIntent: "none — developer scaffolding left in production",
    canonical: `${O}/`,
    indexable: false,
    discovered: true,
    notes: "The only REMOVE on the site. Carries no intent and no equity.",
  },
] as const;

// ── Derived views ─────────────────────────────────────────────────────────

export const KEPT_ROUTES = ROUTE_MIGRATIONS.filter((r) => r.decision === "KEEP");

export const REDIRECTS = ROUTE_MIGRATIONS.filter(
  (r): r is RouteMigration & { target: string } =>
    r.decision === "REDIRECT_301" && typeof r.target === "string",
);

export const REMOVED_ROUTES = ROUTE_MIGRATIONS.filter((r) => r.decision === "REMOVE");

/**
 * §41 — sitemap eligibility. A URL qualifies only when it is kept (200),
 * indexable, and self-canonical. Redirects can never appear.
 */
export function sitemapEligible(): RouteMigration[] {
  return ROUTE_MIGRATIONS.filter(
    (r) =>
      r.decision === "KEEP" &&
      r.indexable &&
      r.canonical === `${O}${r.oldPath === "/" ? "/" : r.oldPath}`,
  );
}

export function findMigration(path: string): RouteMigration | undefined {
  return ROUTE_MIGRATIONS.find((r) => r.oldPath === path);
}
