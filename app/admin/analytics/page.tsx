import type { Metadata } from "next";
import { AppSurface } from "@/components/pages/AppSurface";
import { buildMetadata } from "@/lib/seo/metadata";

/** LEGACY ROUTE — KEEP at 200, never indexable (§42). */
export const metadata: Metadata = buildMetadata({
  title: "Analytics | Solyn Global",
  description: "Analytics-omgeving.",
  path: "/admin/analytics",
  indexable: false,
});

export default function Page() {
  return <AppSurface title="Analytics" body="Deze omgeving is enkel toegankelijk voor beheerders." />;
}
