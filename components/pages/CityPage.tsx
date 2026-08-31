import type { Metadata } from "next";
import Link from "next/link";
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
import { COMPANY_FAQ } from "@/lib/data/faq";
import { allCities, getCityBySlug, type LegacyCity } from "@/lib/data/legacy-cities";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  type Crumb,
} from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

/**
 * The single template behind all 16 legacy `/webdesign-*` routes.
 *
 * §10 — the routes stay flat; the hierarchy is expressed through breadcrumbs,
 * internal links and schema rather than through the filesystem.
 * §7 invariant 7 — the page is redesigned, the route and its ranking content
 * are not.
 */

export function cityMetadata(slug: string): Metadata {
  const city = getCityBySlug(slug);
  if (!city) return {};
  return buildMetadata({
    // Preserved verbatim from production.
    title: city.metaTitle,
    description: city.metaDescription,
    path: `/${city.slug}`,
  });
}

const WHAT_WE_DO = [
  {
    t: "Website laten maken",
    b: "Een snelle, professionele site die op mobiel even goed werkt als op desktop.",
  },
  {
    t: "Lokale SEO",
    b: "Zichtbaar worden voor de zoekopdrachten die klanten in uw gemeente effectief gebruiken.",
  },
  {
    t: "Google Bedrijfsprofiel",
    b: "Correct ingericht en onderhouden, zodat u verschijnt in de kaartresultaten.",
  },
  {
    t: "Technische SEO",
    b: "Snelheid, structuur en indexeerbaarheid — de basis waarop de rest steunt.",
  },
];

export function CityPage({ slug }: { slug: string }) {
  const city = getCityBySlug(slug);
  if (!city) return null;

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Webdesign", path: "/webdesign-bureau" },
    { name: city.name, path: `/${city.slug}` },
  ];

  // §44 — only the FAQ actually rendered below is described in the schema.
  const faqItems = [...(city.extraFAQ ?? []), ...COMPANY_FAQ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: `Webdesign ${city.name}`,
            description: city.metaDescription,
            path: `/${city.slug}`,
            areaName: city.name,
          }),
          faqSchema(faqItems)!,
        ]}
      />

      <Section as="div" size="sm">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
        </Container>
      </Section>

      <Section as="div" size="sm" className="pt-0">
        <Container>
          <Pill tone="accent">
            {city.region === city.name ? city.region : `${city.region} · ${city.name}`}
          </Pill>
          {/* H1 preserved verbatim — this is the ranking signal (§5). */}
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            {city.h1}
          </h1>
          <div className="mt-6 max-w-prose">
            <Prose>
              <p>{city.intro}</p>
            </Prose>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/book" size="lg">
              Gratis SEO-audit aanvragen
            </ButtonLink>
            <ButtonLink href="/portfolio" variant="secondary" size="lg">
              Bekijk ons werk
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {city.localContext ? (
        <Section tone="surface" aria-labelledby="lokaal-heading">
          <Container>
            <SectionHeading
              id="lokaal-heading"
              eyebrow="De regio"
              title={`Webdesign in ${city.name}`}
            />
            <div className="mt-6 max-w-prose">
              <Prose>
                <p>{city.localContext}</p>
              </Prose>
            </div>
          </Container>
        </Section>
      ) : null}

      <Section aria-labelledby="aanpak-heading">
        <Container>
          <SectionHeading
            id="aanpak-heading"
            eyebrow="Wat we doen"
            title="Website én vindbaarheid, in één traject"
            lede="Een mooie website die niemand vindt levert niets op. Wij leveren allebei."
          />
          <Grid cols={2} className="mt-10">
            {WHAT_WE_DO.map((i) => (
              <Card key={i.t}>
                <h3 className="text-lg font-semibold text-ink">{i.t}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">{i.b}</p>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>

      {city.nearbyTowns.length > 0 ? (
        <Section tone="raised" aria-labelledby="omgeving-heading">
          <Container>
            <SectionHeading
              id="omgeving-heading"
              eyebrow="Servicegebied"
              title={`${city.name} en omgeving`}
              lede={`Wij werken vanuit ${SITE.primaryCity} voor bedrijven in ${city.name} en de omliggende gemeenten.`}
            />
            <ul className="mt-8 flex flex-wrap gap-2">
              {city.nearbyTowns.map((town) => (
                <li key={town}>
                  <Pill>{town}</Pill>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-prose text-sm text-ink-subtle">
              Solyn Global is gevestigd in {SITE.primaryCity}. De genoemde gemeenten zijn
              servicegebieden, geen vestigingen.
            </p>
          </Container>
        </Section>
      ) : null}

      <Section aria-labelledby="faq-heading">
        <Container width="prose">
          <SectionHeading id="faq-heading" eyebrow="Veelgestelde vragen" title="Vragen? Antwoorden." />
          <div className="mt-8">
            <Faq items={faqItems} />
          </div>
        </Container>
      </Section>

      <Section tone="ink" aria-labelledby="cta-heading">
        <Container>
          <div className="max-w-2xl">
            <h2 id="cta-heading" className="text-3xl font-semibold text-white md:text-4xl">
              Klaar om beter gevonden te worden in {city.name}?
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Vraag een gratis SEO-audit aan. U krijgt een concreet beeld van waar u vandaag staat.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/book" variant="inverse" size="lg">
                Gratis SEO-audit aanvragen
              </ButtonLink>
              <ButtonLink
                href="/seo-bureau"
                variant="ghost"
                size="lg"
                className="border border-white/25 text-white hover:bg-white/10"
              >
                Onze SEO-aanpak
              </ButtonLink>
            </div>
          </div>

          {/* §39 — keeps every sibling city page within one crawlable hop. */}
          <nav aria-label="Andere regio's" className="mt-12 border-t border-white/10 pt-8">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">
              Webdesign in andere regio&apos;s
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {siblingCities(city).map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/${c.slug}`}
                    className="inline-block py-1.5 text-sm text-white/60 underline-offset-4 hover:text-white hover:underline"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </Section>
    </>
  );
}

/** Limburg siblings first — the cluster we most want to reinforce (§10). */
function siblingCities(current: LegacyCity): LegacyCity[] {
  return allCities()
    .filter((c) => c.slug !== current.slug)
    .sort((a, b) => {
      const aLim = a.region.includes("Limburg") ? 0 : 1;
      const bLim = b.region.includes("Limburg") ? 0 : 1;
      return aLim - bLim || a.name.localeCompare(b.name);
    });
}
