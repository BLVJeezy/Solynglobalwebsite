import type { Metadata } from "next";
import { AppSurface } from "@/components/pages/AppSurface";
import { buildMetadata } from "@/lib/seo/metadata";

/** LEGACY ROUTE — KEEP at 200, never indexable (§42). */
export const metadata: Metadata = buildMetadata({
  title: "Beheer | Solyn Global",
  description: "Beheeromgeving.",
  path: "/admin",
  indexable: false,
});

export default function Page() {
  return <AppSurface title="Beheer" body="Deze omgeving is enkel toegankelijk voor beheerders." />;
}
