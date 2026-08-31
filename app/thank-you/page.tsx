import type { Metadata } from "next";
import { ThankYouPage } from "@/components/pages/ThankYouPage";
import { buildMetadata } from "@/lib/seo/metadata";

/** LEGACY ROUTE — KEEP at 200, never indexable. Conversion tracking fires here. */
export const metadata: Metadata = buildMetadata({
  title: "Bedankt | Solyn Global",
  description: "Uw bericht is goed ontvangen.",
  path: "/thank-you",
  canonicalPath: "/thank-you",
  indexable: false,
});

export default function Page() {
  return <ThankYouPage />;
}
