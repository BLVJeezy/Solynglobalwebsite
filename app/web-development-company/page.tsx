import type { Metadata } from "next";
import { ServicePage, servicePageMetadata } from "@/components/pages/ServicePage";

/** LEGACY ROUTE — KEEP (§5). Path preserved exactly as in production. */
const KEY = "web-development-company";

export const metadata: Metadata = servicePageMetadata(KEY);

export default function Page() {
  return <ServicePage pageKey={KEY} />;
}
