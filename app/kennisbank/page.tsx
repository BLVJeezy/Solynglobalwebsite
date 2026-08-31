import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Card, Container, Grid, Pill, Section } from "@/components/ui/primitives";
import { KNOWLEDGE_ARTICLES } from "@/lib/data/knowledge";
import { breadcrumbSchema, type Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

/** §11 — the knowledge layer index. Informational intent lives here. */
export const metadata: Metadata = buildMetadata({
  title: "Kennisbank | Uitleg over SEO en lokale vindbaarheid | Solyn",
  description:
    "Praktische uitleg over lokale SEO, Google Bedrijfsprofiel en waarom een website wel of niet gevonden wordt. Zonder jargon.",
  path: "/kennisbank",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Kennisbank", path: "/kennisbank" },
];

export default function KennisbankPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <Section as="div" size="sm">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
        </Container>
      </Section>

      <Section as="div" size="sm" className="pt-0">
        <Container>
          <div className="max-w-3xl">
            <Pill tone="accent">Kennisbank</Pill>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Uitleg over SEO en lokale vindbaarheid
            </h1>
            <p className="mt-6 text-lg text-ink-muted">
              Praktische artikels over hoe zoekmachines lokale bedrijven behandelen — zonder jargon
              en zonder verkooppraat.
            </p>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="artikels-heading">
        <Container>
          <h2 id="artikels-heading" className="sr-only">
            Artikels
          </h2>
          <Grid cols={3} as="ul">
            {KNOWLEDGE_ARTICLES.map((a) => (
              <Card as="li" key={a.slug} interactive className="h-full">
                <h3 className="text-lg font-semibold text-ink">
                  <Link href={`/kennisbank/${a.slug}`} className="hover:text-accent">
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">{a.intro}</p>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>
    </>
  );
}
