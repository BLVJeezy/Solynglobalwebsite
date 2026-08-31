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
import { allCities } from "@/lib/data/legacy-cities";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  type Crumb,
} from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site";

/**
 * LEGACY ROUTE — KEEP (§5).
 *
 * Unlike the other /webdesign-* routes, production renders a BESPOKE component
 * here rather than the shared city template, and there is no record for it in
 * the preserved city dataset. So it is rebuilt as what it actually is: the
 * sub-regional hub for Zuid-Limburg, linking down to the municipality pages
 * beneath it (§10, §39).
 */
export const metadata: Metadata = buildMetadata({
  title: "Webdesign Zuid-Limburg | Website Laten Maken | Solyn Global",
  description:
    "Webdesign in Zuid-Limburg. Solyn Global bouwt websites voor KMO's en zelfstandigen in Tongeren, Bilzen, Borgloon, Riemst, Hoeselt en Sint-Truiden.",
  path: "/webdesign-zuid-limburg",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Webdesign", path: "/webdesign-bureau" },
  { name: "Zuid-Limburg", path: "/webdesign-zuid-limburg" },
];

export default function ZuidLimburgPage() {
  // The municipalities that genuinely sit in the Zuid-Limburg sub-region.
  const cities = allCities().filter((c) => c.region === "Zuid-Limburg");
  const faq = [...COMPANY_FAQ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: "Webdesign Zuid-Limburg",
            description:
              "Websites en lokale SEO voor KMO's en zelfstandigen in Zuid-Limburg.",
            path: "/webdesign-zuid-limburg",
            areaName: "Zuid-Limburg",
            areaType: "AdministrativeArea",
          }),
          faqSchema(faq)!,
        ]}
      />

      <Section as="div" size="sm">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
        </Container>
      </Section>

      <Section as="div" size="sm" className="pt-0">
        <Container>
          <div className="max-w-3xl">
            <Pill tone="accent">Zuid-Limburg</Pill>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Webdesign in Zuid-Limburg
            </h1>
            <div className="mt-6">
              <Prose>
                <p>
                  Zuid-Limburg is een regio van kleinere kernen met sterke lokale economieën. Wie
                  hier onderneemt, concurreert niet met heel Vlaanderen maar met de zaak twee
                  straten verder. Precies daarom werkt lokale zichtbaarheid hier zo goed.
                </p>
                <p>
                  Wij werken vanuit {SITE.primaryCity} voor bedrijven in de hele regio: van
                  bouwbedrijven en horecazaken tot zelfstandige dienstverleners en praktijken.
                </p>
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
          </div>
        </Container>
      </Section>

      {/* §39 — the hub links down to every municipality page beneath it. */}
      <Section tone="surface" aria-labelledby="gemeenten-heading">
        <Container>
          <SectionHeading
            id="gemeenten-heading"
            eyebrow="Gemeenten"
            title="Webdesign per gemeente in Zuid-Limburg"
            lede="Bekijk de pagina voor uw eigen gemeente voor lokale context."
          />
          <Grid cols={3} as="ul" className="mt-10">
            {cities.map((c) => (
              <Card as="li" key={c.slug} interactive>
                <h2 className="text-lg font-semibold text-ink">
                  <Link href={`/${c.slug}`} className="hover:text-accent">
                    Webdesign {c.name}
                  </Link>
                </h2>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">
                  {c.nearbyTowns.length > 0
                    ? `Ook actief richting ${c.nearbyTowns.slice(0, 3).join(", ")}.`
                    : `Websites en lokale SEO voor bedrijven in ${c.name}.`}
                </p>
              </Card>
            ))}
          </Grid>

          <p className="mt-8 max-w-prose text-sm text-ink-subtle">
            Solyn Global is gevestigd in {SITE.primaryCity}. De genoemde gemeenten zijn
            servicegebieden, geen vestigingen.
          </p>
        </Container>
      </Section>

      <Section aria-labelledby="aanpak-heading">
        <Container>
          <SectionHeading
            id="aanpak-heading"
            eyebrow="Wat we doen"
            title="Website én vindbaarheid, in één traject"
          />
          <Grid cols={2} className="mt-10">
            {[
              { t: "Website laten maken", b: "Snel, professioneel, en op mobiel even goed als op desktop." },
              { t: "Lokale SEO", b: "Zichtbaar worden voor zoekopdrachten uit uw eigen gemeente." },
              { t: "Google Bedrijfsprofiel", b: "Correct ingericht zodat u in de kaartresultaten verschijnt." },
              { t: "Technische SEO", b: "Snelheid, structuur en indexeerbaarheid als basis." },
            ].map((i) => (
              <Card key={i.t}>
                <h3 className="text-lg font-semibold text-ink">{i.t}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">{i.b}</p>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>

      <Section tone="raised" aria-labelledby="faq-heading">
        <Container width="prose">
          <SectionHeading id="faq-heading" title="Veelgestelde vragen" />
          <div className="mt-8">
            <Faq items={faq} />
          </div>
        </Container>
      </Section>

      <Section tone="ink" aria-labelledby="cta-heading">
        <Container>
          <div className="max-w-2xl">
            <h2 id="cta-heading" className="text-3xl font-semibold text-white md:text-4xl">
              Beter gevonden worden in Zuid-Limburg?
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Vraag een gratis SEO-audit aan en ontdek waar u vandaag staat.
            </p>
            <div className="mt-8">
              <ButtonLink href="/book" variant="inverse" size="lg">
                Gratis SEO-audit aanvragen
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
