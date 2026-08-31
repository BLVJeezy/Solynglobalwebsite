import type { Metadata } from "next";
import { BookPage } from "@/components/pages/BookPage";
import { buildMetadata } from "@/lib/seo/metadata";

/**
 * LEGACY ROUTE — KEEP at 200, canonical to /book (§5, §7 invariant 3).
 *
 * Production renders the same component here as at /book, and /pricing 301s to
 * this path — so it must keep resolving. Canonicalising rather than redirecting
 * preserves any equity while removing the duplicate-intent conflict.
 */
export const metadata: Metadata = buildMetadata({
  title: "Gratis SEO-audit aanvragen | Solyn Global",
  description:
    "Vraag een gratis SEO-audit aan. U krijgt een concreet overzicht van uw technische status, uw zichtbaarheid in Google en uw concurrentie in de regio.",
  path: "/apply",
  canonicalPath: "/book",
  indexable: false,
});

export default function Page() {
  return <BookPage path="/apply" />;
}
