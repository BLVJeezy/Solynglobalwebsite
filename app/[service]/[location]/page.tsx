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
import { publishedLocationsForService, publishedPairs, findPair } from "@/lib/data/publication";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  type Crumb,
} from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

/**
 * §32 / §35 — the service + location page.
 *
 * §34 — DOORWAY PREVENTION IS ENFORCED HERE. `dynamicParams = false` means the
 * ONLY pages that exist are the pairs explicitly approved in publication.ts.
 * Any other combination is a hard 404, not a thin auto-generated page. Adding a
 * database record does not create a URL; a human decision does.
 *
 * Differentiation is structural, not templated: each page combines the
 * service's own real task list, price factors and FAQ with the municipality's
 * real postal codes, sub-municipalities and neighbouring towns. No paragraph is
 * reused with a swapped city name.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedPairs().map((p) => ({
    service: p.service.slug,
    location: p.location.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string; location: string }>;
}): Promise<Metadata> {
  const { service: s, location: l } = await params;
  const pair = findPair(s, l);
  if (!pair) return {};
  const { service, location } = pair;

  return buildMetadata({
    title: `${service.displayName} ${location.municipality} nodig? Vind een lokale ${service.name} | Solyn`,
    description: `${service.displayName} nodig in ${location.municipality}? Beschrijf je vraag en Solyn brengt je in contact met geschikte ${service.plural} uit ${location.municipality} en omgeving.`,
    path: `/${service.slug}/${location.slug}`,
  });
}

export default async function ServiceLocationPage({
  params,
}: {
  params: Promise<{ service: string; location: string }>;
}) {
  const { service: s, location: l } = await params;
  const pair = findPair(s, l);
  if (!pair) notFound();

  const { service, location } = pair;
  const otherLocations = publishedLocationsForService(service.slug).filter(
    (x) => x.slug !== location.slug,
  );

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Bedrijf zoeken", path: "/bedrijf-zoeken" },
    { name: service.displayName, path: `/${service.slug}` },
    { name: location.municipality, path: `/${service.slug}/${location.slug}` },
  ];

  const isPrimaryCity = location.municipality === SITE.primaryCity;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: `${service.displayName} ${location.municipality}`,
            description: service.summary,
            path: `/${service.slug}/${location.slug}`,
            areaName: location.municipality,
            areaType: "City",
          }),
          faqSchema(service.faq)!,
        ]}
      />

      <Section as="div" size="sm">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
        </Container>
      </Section>

      {/* §35 — H1 states the local intent directly. */}
      <Section as="div" size="sm" className="pt-0">
        <Container>
          <div className="max-w-3xl">
            <Pill tone="accent">
              {location.municipality} · {location.region}
            </Pill>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              {service.displayName} in {location.municipality} nodig?
            </h1>
            <div className="mt-6">
              <Prose>
                <p>
                  {service.summary} Beschrijf wat er moet gebeuren en Solyn brengt je in contact
                  met {service.plural} die in {location.municipality} en omgeving werken.
                </p>
              </Prose>
            </div>
            <div className="mt-8">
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
          <SectionHeading id="werkwijze-heading" title="Zo werkt je aanvraag via Solyn" />
          <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Beschrijf je vraag", b: "Een paar korte vragen over wat er moet gebeuren." },
              { t: "Geef je locatie op", b: `Bijvoorbeeld ${location.postalCodes[0]} ${location.municipality}.` },
              { t: "Wij zoeken bedrijven", b: `${service.plural} die in ${location.municipality} werken.` },
              { t: "Jij kiest", b: "Zij nemen contact op, jij beslist met wie je verder gaat." },
            ].map((s2, i) => (
              <li key={s2.t}>
                <Card className="h-full">
                  <span className="text-sm font-semibold tabular-nums text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-ink">{s2.t}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">{s2.b}</p>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Real local facts — the substance that makes this page not a doorway. */}
      <Section tone="raised" aria-labelledby="omgeving-heading">
        <Container>
          <SectionHeading
            id="omgeving-heading"
            title={`${service.plural.charAt(0).toUpperCase()}${service.plural.slice(1)} in ${location.municipality} en omgeving`}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <div>
              <Prose>
                <p>
                  {location.municipality} valt onder postcode
                  {location.postalCodes.length > 1 ? "s" : ""}{" "}
                  {location.postalCodes.join(", ")}
                  {location.subMunicipalities.length > 0 ? (
                    <>
                      {" "}
                      en omvat onder meer {location.subMunicipalities.slice(0, 6).join(", ")}
                      {location.subMunicipalities.length > 6 ? " en andere deelgemeenten" : ""}
                    </>
                  ) : null}
                  .
                </p>
                {isPrimaryCity ? (
                  <p>
                    Solyn Global is zelf gevestigd in {location.municipality}. Dat is ook de
                    gemeente waar we het netwerk als eerste uitbouwen.
                  </p>
                ) : (
                  <p>
                    {location.municipality} grenst aan {location.neighbours.slice(0, 4).join(", ")}.
                    Veel vakmensen werken over die gemeentegrenzen heen, dus je aanvraag bereikt
                    ook bedrijven uit de buurgemeenten.
                  </p>
                )}
              </Prose>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                Deelgemeenten en omliggende gemeenten
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {[...location.subMunicipalities, ...location.neighbours].slice(0, 18).map((n) => (
                  <li key={n}>
                    <Pill>{n}</Pill>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* §8 — never present a service area as an office. */}
          <p className="mt-8 max-w-prose text-sm text-ink-subtle">
            Solyn Global is gevestigd in {SITE.primaryCity}. De genoemde gemeenten zijn
            servicegebieden, geen vestigingen.
          </p>
        </Container>
      </Section>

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
              Vraag gratis een {service.name} aan in {location.municipality}
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Beschrijf kort wat je nodig hebt. Wij brengen je in contact met de juiste bedrijven.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`/aanvraag?dienst=${service.slug}`} variant="inverse" size="lg">
                Start je aanvraag
              </ButtonLink>
              <ButtonLink
                href={`/${service.slug}`}
                variant="ghost"
                size="lg"
                className="border border-white/25 text-white hover:bg-white/10"
              >
                Alles over {service.name}
              </ButtonLink>
            </div>
          </div>

          {otherLocations.length > 0 ? (
            <nav aria-label="Andere gemeenten" className="mt-12 border-t border-white/10 pt-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">
                {service.displayName} in andere gemeenten
              </h3>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {otherLocations.map((o) => (
                  <li key={o.id}>
                    <Link
                      href={`/${service.slug}/${o.slug}`}
                      className="inline-block py-1.5 text-sm text-white/60 underline-offset-4 hover:text-white hover:underline"
                    >
                      {o.municipality}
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
