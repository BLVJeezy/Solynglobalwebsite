import type { Metadata } from "next";
import { CityPage, cityMetadata } from "@/components/pages/CityPage";

/**
 * LEGACY ROUTE — KEEP (§5). Path preserved exactly as it exists in production.
 * Content and metadata come from the preserved city record.
 */
const SLUG = "webdesign-sint-truiden";

export const metadata: Metadata = cityMetadata(SLUG);

export default function Page() {
  return <CityPage slug={SLUG} />;
}
