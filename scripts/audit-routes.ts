/**
 * Route audit — enforces the migration contract at build time (§56).
 *
 * This exists because §51's failure conditions are silent: a deleted ranking
 * URL, a slug collision or a redirect leaking into the sitemap all build
 * cleanly and only surface weeks later in Search Console. This script turns
 * each of those into a failed build.
 *
 * Run with: npm run audit:routes
 */

import { existsSync } from "node:fs";
import { join } from "node:path";
import { RESERVED_ROOT_SLUGS, publishedPairs } from "../lib/data/publication";
import { indexableServices, SERVICES } from "../lib/data/services";
import { allCityPaths } from "../lib/data/legacy-cities";
import {
  ROUTE_MIGRATIONS,
  REDIRECTS,
  sitemapEligible,
} from "../lib/seo/route-migration";

const APP = join(process.cwd(), "app");

const failures: string[] = [];
const notes: string[] = [];

function fail(msg: string) {
  failures.push(msg);
}

/** Does a static App Router page exist for this path? */
function hasStaticPage(path: string): boolean {
  if (path === "/") return existsSync(join(APP, "page.tsx"));
  const segments = path.replace(/^\//, "").split("/");
  return existsSync(join(APP, ...segments, "page.tsx"));
}

// ── 1. Every KEEP route must actually be served ──────────────────────────
for (const route of ROUTE_MIGRATIONS) {
  if (route.decision !== "KEEP") continue;

  if (hasStaticPage(route.oldPath)) continue;

  // May legitimately be served by the dynamic marketplace segment.
  const segments = route.oldPath.replace(/^\//, "").split("/");
  const viaDynamic =
    (segments.length === 1 && indexableServices().some((s) => s.slug === segments[0])) ||
    (segments.length === 2 &&
      publishedPairs().some(
        (p) => p.service.slug === segments[0] && p.location.slug === segments[1],
      ));

  if (!viaDynamic) {
    fail(`KEEP route "${route.oldPath}" has no page. It would 404 — this is a §51 failure.`);
  }
}

// ── 2. Redirect sources must NOT also have a page ─────────────────────────
for (const r of REDIRECTS) {
  if (hasStaticPage(r.oldPath)) {
    fail(
      `"${r.oldPath}" is declared REDIRECT_301 but also has a page.tsx. ` +
        `The page would shadow the redirect.`,
    );
  }
}

// ── 3. Redirect targets must resolve ──────────────────────────────────────
for (const r of REDIRECTS) {
  const target = ROUTE_MIGRATIONS.find((m) => m.oldPath === r.target);
  if (!target) {
    fail(`Redirect "${r.oldPath}" → "${r.target}" targets a path not in the migration map.`);
  } else if (target.decision === "REDIRECT_301") {
    fail(`Redirect "${r.oldPath}" → "${r.target}" points at another redirect (chain).`);
  }
}

// ── 4. No redirect may appear in the sitemap (§41) ────────────────────────
const sitemapPaths = new Set(sitemapEligible().map((r) => r.oldPath));
for (const r of REDIRECTS) {
  if (sitemapPaths.has(r.oldPath)) {
    fail(`Redirect "${r.oldPath}" is present in the sitemap. §41 forbids this.`);
  }
}

// ── 5. Non-indexable routes must not appear in the sitemap ───────────────
for (const route of ROUTE_MIGRATIONS) {
  if (!route.indexable && sitemapPaths.has(route.oldPath)) {
    fail(`Non-indexable route "${route.oldPath}" is present in the sitemap.`);
  }
}

// ── 6. Service slugs must never collide with a legacy route (§32) ────────
for (const service of SERVICES) {
  if (RESERVED_ROOT_SLUGS.includes(service.slug)) {
    fail(`Service slug "${service.slug}" is a reserved root slug and would shadow a legacy route.`);
  }
  const collision = ROUTE_MIGRATIONS.find((r) => r.oldPath === `/${service.slug}`);
  if (collision) {
    fail(
      `Service slug "${service.slug}" collides with legacy route "${collision.oldPath}". ` +
        `The static route wins and the service page becomes unreachable.`,
    );
  }
  if (hasStaticPage(`/${service.slug}`)) {
    fail(`Service slug "${service.slug}" is shadowed by a static page at app/${service.slug}/page.tsx.`);
  }
}

// ── 7. Every published pair must resolve to real, enabled records (§34) ──
for (const pair of publishedPairs()) {
  if (!pair.service.seoEnabled) {
    fail(`Published pair ${pair.service.slug}/${pair.location.slug} uses a non-SEO service.`);
  }
  if (!pair.location.seoEnabled) {
    fail(`Published pair ${pair.service.slug}/${pair.location.slug} uses a non-SEO location.`);
  }
}

// ── 8. Every legacy city route is present ────────────────────────────────
for (const path of allCityPaths()) {
  if (!hasStaticPage(path)) {
    fail(`Legacy city route "${path}" has no page.`);
  }
}

// ── Report ────────────────────────────────────────────────────────────────
const kept = ROUTE_MIGRATIONS.filter((r) => r.decision === "KEEP").length;
const removed = ROUTE_MIGRATIONS.filter((r) => r.decision === "REMOVE").length;
const discovered = ROUTE_MIGRATIONS.filter((r) => r.discovered).length;

notes.push(`Routes in migration map : ${ROUTE_MIGRATIONS.length}`);
notes.push(`  KEEP                  : ${kept}`);
notes.push(`  REDIRECT_301          : ${REDIRECTS.length}`);
notes.push(`  REMOVE                : ${removed}`);
notes.push(`  Found by discovery    : ${discovered} (absent from specification §6)`);
notes.push(`Sitemap-eligible legacy : ${sitemapEligible().length}`);
notes.push(`Marketplace services    : ${indexableServices().length}`);
notes.push(`Published service+city  : ${publishedPairs().length}`);

console.log("\nRoute audit\n" + "─".repeat(46));
for (const n of notes) console.log("  " + n);

if (failures.length > 0) {
  console.error("\n✗ FAILED — " + failures.length + " problem(s):\n");
  for (const f of failures) console.error("  • " + f);
  console.error("");
  process.exit(1);
}

console.log("\n✓ All route invariants hold.\n");
