import type { Metadata } from "next";
import { BookPage } from "@/components/pages/BookPage";
import { buildMetadata } from "@/lib/seo/metadata";

/** LEGACY ROUTE — KEEP (§5). Canonical of the /book + /apply pair. */
export const metadata: Metadata = buildMetadata({
  title: "Gratis SEO-audit aanvragen | Solyn Global",
  description:
    "Vraag een gratis SEO-audit aan. U krijgt een concreet overzicht van uw technische status, uw zichtbaarheid in Google en uw concurrentie in de regio.",
  path: "/book",
});

export default function Page() {
  return <BookPage path="/book" />;
}
