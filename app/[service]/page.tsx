import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ButtonLink,
  Card,
  Container,
  Faq,
  Grid,
  Pill,
  Prose,
  Section,
  SectionHeading,
} from "@/components/ui/primitives";
import { getCategory } from "@/lib/data/categories";
import { publishedLocationsForService, RESERVED_ROOT_SLUGS } from "@/lib/data/publication";
import { getService, indexableServices } from "@/lib/data/services";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  type Crumb,
} from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

/**
 * §31 — the service hub page.
 *
 * This dynamic segment sits at the site root alongside the legacy static
 * routes. Next.js resolves static segments before dynamic ones, so
 * /seo-bureau and /portfolio always win; this file only ever receives slugs
 * that no static route claimed. `RESERVED_ROOT_SLUGS` plus the route audit
 * script make that guarantee explicit rather than incidental.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return indexableServices().map((s) => ({ service: s.slug }));
}

function resolve(slug: string) {
  if (RESERVED_ROOT_SLUGS.includes(slug)) return undefined;
  const service = getService(slug);
  if (!service || !service.active || !service.seoEnabled) return undefined;
  return service;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: slug } = await params;
  const service = resolve(slug);
  if (!service) return {};

  return buildMetadata({
    title: `${service.displayName} nodig? Vind een lokale ${service.name} | Solyn`,
    description: `${service.displayName} nodig in Limburg? Beschrijf je vraag en Solyn brengt je in contact met geschikte ${service.plural} uit jouw regio. Gratis en vrijblijvend.`,
    path: `/${service.slug}`,
  });
}

export default async function ServiceHubPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: slug } = await params;
  const service = resolve(slug);
  if (!service) notFound();

  const category = getCategory(service.categoryId);
  const locations = publishedLocationsForService(service.slug);
  const siblings = indexableServices().filter(
    (s) => s.categoryId === service.categoryId && s.slug !== service.slug,
  );

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Bedrijf zoeken", path: "/bedrijf-zoeken" },
    { name: service.displayName, path: `/${service.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: service.displayName,
            description: service.summary,
            path: `/${service.slug}`,
            areaName: SITE.primaryRegion,
            areaType: "AdministrativeArea",
          }),
          faqSchema(service.faq)!,
        ]}
      />

      <Section as="div" size="sm">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
        </Container>
      </Section>

      {/* H1 — one primary heading, stating the intent (§36) */}
      <Section as="div" size="sm" className="pt-0">
        <Container>
          <div className="max-w-3xl">
            {category ? <Pill tone="accent">{category.name}</Pill> : null}
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              {service.displayName} nodig?
            </h1>
            <div className="mt-6">
              <Prose>
                <p>{service.summary}</p>
              </Prose>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`/aanvraag?dienst=${service.slug}`} size="lg">
                Start je aanvraag
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-ink-subtle">Gratis en vrijblijvend.</p>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="taken-heading">
        <Container>
          <SectionHeading
            id="taken-heading"
            title={`Waarvoor kun je een ${service.name} inschakelen?`}
          />
          <Grid cols={3} as="ul" className="mt-10">
            {service.tasks.map((t) => (
              <Card as="li" key={t.label}>
                <h3 className="text-base font-semibold text-ink">{t.label}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">{t.detail}</p>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>

      <Section aria-labelledby="werkwijze-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading id="werkwijze-heading" title="Zo werkt je aanvraag via Solyn" />
              <ol className="mt-8 space-y-5">
                {[
                  "Je kiest je dienst en beantwoordt een paar korte vragen.",
                  "Je geeft je gemeente en je timing op.",
                  "Wij zoeken bedrijven die jouw dienst in jouw regio aanbieden.",
                  "Zij nemen rechtstreeks contact met je op. Jij beslist.",
                ].map((s, i) => (
                  <li key={s} className="flex gap-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent-ink">
                      {i + 1}
                    </span>
                    <p className="text-base leading-relaxed text-ink-muted">{s}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <SectionHeading title="Wat bepaalt de prijs?" level={3} />
              <ul className="mt-6 space-y-3">
                {service.priceFactors.map((f) => (
                  <li key={f} className="flex gap-3 border-b border-line pb-3 last:border-0">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="text-base text-ink-muted">{f}</span>
                  </li>
                ))}
              </ul>
              {/* §54 — no invented price ranges. */}
              <p className="mt-6 text-sm text-ink-subtle">
                Solyn publiceert geen richtprijzen. De bedrijven die reageren geven je een prijs op
                basis van jouw specifieke situatie.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* §39 — links down to the published service/location pages. */}
      {locations.length > 0 ? (
        <Section tone="raised" aria-labelledby="regio-heading">
          <Container>
            <SectionHeading
              id="regio-heading"
              title={`${service.displayName} per gemeente`}
              lede={`Bekijk de pagina voor jouw gemeente, of start meteen je aanvraag.`}
            />
            <ul className="mt-8 flex flex-wrap gap-2">
              {locations.map((l) => (
                <li key={l.id}>
                  <Link
                    href={`/${service.slug}/${l.slug}`}
                    className="inline-flex min-h-11 items-center rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:text-accent"
                  >
                    {service.displayName} {l.municipality}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <Section aria-labelledby="faq-heading">
        <Container width="prose">
          <SectionHeading id="faq-heading" title="Veelgestelde vragen" />
          <div className="mt-8">
            <Faq items={service.faq} />
          </div>
        </Container>
      </Section>

      <Section tone="ink" aria-labelledby="cta-heading">
        <Container>
          <div className="max-w-2xl">
            <h2 id="cta-heading" className="text-3xl font-semibold text-white md:text-4xl">
              Vraag gratis een {service.name} aan
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Beschrijf kort wat je nodig hebt. Wij doen de rest.
            </p>
            <div className="mt-8">
              <ButtonLink href={`/aanvraag?dienst=${service.slug}`} variant="inverse" size="lg">
                Start je aanvraag
              </ButtonLink>
            </div>
          </div>

          {siblings.length > 0 ? (
            <nav aria-label="Verwante diensten" className="mt-12 border-t border-white/10 pt-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">
                Verwante diensten
              </h3>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {siblings.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/${s.slug}`}
                      className="inline-block py-1.5 text-sm text-white/60 underline-offset-4 hover:text-white hover:underline"
                    >
                      {s.displayName}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </Container>
      </Section>
    </>
  );
}
