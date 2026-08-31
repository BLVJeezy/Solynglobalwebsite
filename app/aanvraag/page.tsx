import type { Metadata } from "next";
import { Suspense } from "react";
import { RequestFlow } from "@/components/lead/RequestFlow";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container, Section } from "@/components/ui/primitives";
import { getService } from "@/lib/data/services";
import type { Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

/**
 * The request flow itself.
 *
 * Marked non-indexable: it is a transactional surface, not a landing page. The
 * indexable entry points are /bedrijf-zoeken and the individual service pages,
 * which link here (§41 — only self-canonical 200s belong in the sitemap).
 */
export const metadata: Metadata = buildMetadata({
  title: "Start je aanvraag | Solyn",
  description:
    "Beschrijf wat je nodig hebt en Solyn brengt je in contact met geschikte bedrijven in jouw regio.",
  path: "/aanvraag",
  indexable: false,
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Bedrijf zoeken", path: "/bedrijf-zoeken" },
  { name: "Aanvraag", path: "/aanvraag" },
];

export default async function AanvraagPage({
  searchParams,
}: {
  searchParams: Promise<{ dienst?: string }>;
}) {
  const params = await searchParams;
  // Only accept a slug that resolves to a real, active service.
  const requested = params.dienst ? getService(params.dienst) : undefined;
  const initialServiceSlug = requested?.active ? requested.slug : "";

  return (
    <>
      <Section as="div" size="sm">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
        </Container>
      </Section>

      <Section as="div" size="sm" className="pt-0">
        <Container width="prose">
          <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Start je aanvraag
          </h1>
          <p className="mt-4 text-lg text-ink-muted">
            Een paar korte vragen. Daarna brengen we je in contact met geschikte bedrijven uit
            jouw regio.
          </p>

          <div className="mt-10">
            <Suspense fallback={null}>
              <RequestFlow initialServiceSlug={initialServiceSlug} />
            </Suspense>
          </div>

          <p className="mt-6 text-sm text-ink-subtle">
            Gratis en vrijblijvend. Je aanvraag wordt alleen gedeeld met bedrijven die relevant
            zijn voor jouw vraag.
          </p>
        </Container>
      </Section>
    </>
  );
}
