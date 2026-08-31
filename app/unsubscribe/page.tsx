import type { Metadata } from "next";
import { AppSurface } from "@/components/pages/AppSurface";
import { buildMetadata } from "@/lib/seo/metadata";

/** LEGACY ROUTE — KEEP at 200, never indexable (§42). */
export const metadata: Metadata = buildMetadata({
  title: "Uitschrijven | Solyn Global",
  description: "Uitschrijven voor berichten van Solyn Global.",
  path: "/unsubscribe",
  indexable: false,
});

export default function Page() {
  return <AppSurface title="Uitschrijven" body="Wil je je uitschrijven voor onze berichten? Stuur een bericht en we verwerken dat meteen." />;
}
