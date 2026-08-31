import type { Metadata } from "next";
import { ShowcasePage } from "@/components/pages/ShowcasePage";
import { buildMetadata } from "@/lib/seo/metadata";

/** LEGACY ROUTE — KEEP (§5). Canonical of the /showcase + /realisaties pair. */
export const metadata: Metadata = buildMetadata({
  title: "Showcase | Realisaties van Solyn Global",
  description:
    "Beelden uit websites en projecten die Solyn Global opleverde voor bedrijven in Limburg en daarbuiten.",
  path: "/showcase",
});

export default function Page() {
  return <ShowcasePage path="/showcase" />;
}
