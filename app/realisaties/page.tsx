import type { Metadata } from "next";
import { ShowcasePage } from "@/components/pages/ShowcasePage";
import { buildMetadata } from "@/lib/seo/metadata";

/**
 * LEGACY ROUTE — KEEP at 200, canonical to /showcase (§5, §7 invariant 3).
 *
 * Production renders the identical component at both paths. Redirecting would
 * discard any equity this URL holds; leaving both self-canonical would create
 * two pages competing for one intent. Canonicalising resolves it losslessly.
 */
export const metadata: Metadata = buildMetadata({
  title: "Realisaties | Solyn Global",
  description:
    "Beelden uit websites en projecten die Solyn Global opleverde voor bedrijven in Limburg en daarbuiten.",
  path: "/realisaties",
  canonicalPath: "/showcase",
  indexable: false,
});

export default function Page() {
  return <ShowcasePage path="/realisaties" />;
}
