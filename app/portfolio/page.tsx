import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ButtonLink,
  Card,
  Container,
  Grid,
  Pill,
  Section,
  SectionHeading,
} from "@/components/ui/primitives";
import { CASES } from "@/lib/data/cases";
import { breadcrumbSchema, type Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

/** LEGACY ROUTE — KEEP (§5). */
export const metadata: Metadata = buildMetadata({
  title: "Portfolio | Websites gebouwd door Solyn Global",
  description:
    "Een selectie van websites die Solyn Global bouwde voor KMO's, zelfstandigen en startups in Limburg en daarbuiten.",
  path: "/portfolio",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
];

export default function PortfolioPage() {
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
          <Pill tone="accent">Cases</Pill>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Websites die we bouwden
          </h1>
          <p className="mt-6 max-w-prose text-lg text-ink-muted">
            Een selectie van projecten voor KMO&apos;s, zelfstandigen en startups.
          </p>
        </Container>
      </Section>

      <Section aria-labelledby="cases-heading">
        <Container>
          <h2 id="cases-heading" className="sr-only">
            Overzicht van projecten
          </h2>
          <Grid cols={3} as="ul">
            {CASES.map((c) => (
              <Card as="li" key={c.id} className="overflow-hidden p-0" interactive>
                <div className="relative aspect-[16/10] border-b border-line bg-raised">
                  <Image
                    src={c.image}
                    alt={`Website van ${c.name}, gebouwd door Solyn Global`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-ink">{c.name}</h3>
                  {/*
                    §54 / §51 — no invented sector descriptions, results or
                    testimonials. These render only once real, verified values
                    are supplied in lib/data/cases.ts.
                  */}
                  {c.summary ? (
                    <p className="mt-2 text-base leading-relaxed text-ink-muted">{c.summary}</p>
                  ) : null}
                  {c.metrics.length > 0 ? (
                    <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
                      {c.metrics.map((m) => (
                        <div key={m.label}>
                          <dt className="text-xs uppercase tracking-wide text-ink-subtle">
                            {m.label}
                          </dt>
                          <dd className="text-lg font-semibold text-ink">{m.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {c.url ? (
                    <a
                      href={c.url}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="mt-4 inline-block text-sm font-medium text-accent underline underline-offset-2"
                    >
                      Bekijk de site
                    </a>
                  ) : null}
                </div>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>

      <Section tone="ink" aria-labelledby="cta-heading">
        <Container>
          <div className="max-w-2xl">
            <h2 id="cta-heading" className="text-3xl font-semibold text-white md:text-4xl">
              Uw project hier?
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Vraag een gratis SEO-audit aan. We bekijken waar u vandaag staat en wat er mogelijk
              is.
            </p>
            <div className="mt-8">
              <ButtonLink href="/book" variant="inverse" size="lg">
                Gratis SEO-audit aanvragen
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="surface" size="sm">
        <Container>
          <SectionHeading
            title="Meer werk bekijken"
            level={2}
            lede="Onze showcase toont extra realisaties en detailbeelden."
          />
          <div className="mt-6">
            <ButtonLink href="/showcase" variant="secondary">
              Naar de showcase
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
