import type { Metadata } from "next";
import { AppSurface } from "@/components/pages/AppSurface";
import { buildMetadata } from "@/lib/seo/metadata";

/** LEGACY ROUTE — KEEP at 200, never indexable (§42). */
export const metadata: Metadata = buildMetadata({
  title: "Wachtwoord opnieuw instellen | Solyn Global",
  description: "Wachtwoord opnieuw instellen.",
  path: "/reset-password",
  indexable: false,
});

export default function Page() {
  return <AppSurface title="Wachtwoord opnieuw instellen" body="Het klantenportaal wordt momenteel gemigreerd. Neem contact op als u toegang nodig heeft." />;
}
