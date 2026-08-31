import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ButtonLink,
  Card,
  Container,
  Faq,
  Pill,
  Section,
  SectionHeading,
} from "@/components/ui/primitives";
import { categoriesInOrder } from "@/lib/data/categories";
import { declaredServiceAreas } from "@/lib/data/locations";
import { breadcrumbSchema, faqSchema, type Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { COMPANY, NETWORK_FALLBACK_COPY } from "@/lib/site";

/** §29 — the business-side lead page. */
export const metadata: Metadata = buildMetadata({
  title: "Aanvragen ontvangen van klanten uit jouw regio | Solyn",
  description:
    "Ontvang concrete aanvragen van klanten die jouw dienst al zoeken in Limburg. Geen koude contacten. Stel je profiel in en ontvang relevante aanvragen.",
  path: "/leads",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Aanvragen ontvangen", path: "/leads" },
];

const STEPS = [
  { n: "01", t: "Bedrijfsprofiel", b: "Je registreert je bedrijf met je contactgegevens en je specialisatie." },
  { n: "02", t: "Diensten en regio", b: "Je geeft aan welke diensten je aanbiedt en in welke gemeenten je werkt." },
  { n: "03", t: "Ontvang relevante aanvragen", b: "Je krijgt alleen aanvragen die passen bij je diensten en je werkgebied." },
  { n: "04", t: "Neem contact op", b: "Je krijgt de contactgegevens en belt de klant zelf." },
];

const FAQ = [
  {
    q: "Wat kost het om aanvragen te ontvangen?",
    a: "Het commerciële model wordt per bedrijf afgesproken. Neem contact op en we bekijken samen wat past bij je volume en je regio.",
  },
  {
    q: "Krijg ik aanvragen uit heel Limburg?",
    a: "Nee. Je geeft zelf aan in welke gemeenten je werkt. Je ontvangt alleen aanvragen uit dat gebied, voor de diensten die je aanbiedt.",
  },
  {
    q: "Hoeveel aanvragen kan ik verwachten?",
    a: "Dat hangt af van je dienst en je regio, en het netwerk is nog in opbouw. We doen daar geen voorspellingen over die we niet kunnen onderbouwen.",
  },
  {
    q: "Krijgen meerdere bedrijven dezelfde aanvraag?",
    a: "Een aanvraag kan bij meerdere passende bedrijven terechtkomen, zodat de klant kan vergelijken. Dat wordt vooraf duidelijk afgesproken.",
  },
];

export default function LeadsPage() {
  const areas = declaredServiceAreas();
  const categories = categoriesInOrder();

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(FAQ)!]} />

      <Section as="div" size="sm">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
        </Container>
      </Section>

      <Section as="div" size="sm" className="pt-0">
        <Container>
          <div className="max-w-3xl">
            <Pill tone="accent">Voor bedrijven</Pill>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Nieuwe aanvragen van klanten die jouw dienst al zoeken.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Geen koude contacten. Concrete aanvragen uit jouw regio, van mensen die actief op
              zoek zijn naar wat jij aanbiedt.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg">
                Aanmelden als bedrijf
              </ButtonLink>
              <ButtonLink href="/bedrijf-zoeken" variant="secondary" size="lg">
                Bekijk het aanbod
              </ButtonLink>
            </div>
            {/* §30 — no invented network statistics. */}
            <p className="mt-6 text-sm text-ink-subtle">{NETWORK_FALLBACK_COPY}</p>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="werkwijze-heading">
        <Container>
          <SectionHeading id="werkwijze-heading" eyebrow="Zo werkt het" title="In vier stappen" />
          <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n}>
                <Card className="h-full">
                  <span className="text-sm font-semibold tabular-nums text-accent">{s.n}</span>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{s.t}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">{s.b}</p>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section aria-labelledby="regio-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                id="regio-heading"
                eyebrow="Werkgebied"
                title="Waar we vandaag actief zijn"
                lede="Het netwerk start in Zuid-Limburg en breidt stap voor stap uit."
              />
              <ul className="mt-8 flex flex-wrap gap-2">
                {areas.map((a) => (
                  <li key={a.id}>
                    <Pill>{a.municipality}</Pill>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                Categorieën
              </h2>
              <ul className="mt-5 space-y-3">
                {categories.map((c) => (
                  <li key={c.id} className="border-b border-line pb-3 last:border-0">
                    <p className="text-base font-medium text-ink">{c.name}</p>
                    <p className="mt-0.5 text-sm text-ink-muted">{c.blurb}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="raised" aria-labelledby="faq-heading">
        <Container width="prose">
          <SectionHeading id="faq-heading" title="Veelgestelde vragen" />
          <div className="mt-8">
            <Faq items={FAQ} />
          </div>
        </Container>
      </Section>

      <Section tone="ink" aria-labelledby="cta-heading">
        <Container>
          <div className="max-w-2xl">
            <h2 id="cta-heading" className="text-3xl font-semibold text-white md:text-4xl">
              Interesse om aan te sluiten?
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Neem contact op en we bekijken samen of je bedrijf past bij het netwerk en welke
              regio&apos;s voor jou relevant zijn.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="inverse" size="lg">
                Contact opnemen
              </ButtonLink>
              {COMPANY.email ? (
                <ButtonLink
                  href={`mailto:${COMPANY.email}`}
                  variant="ghost"
                  size="lg"
                  className="border border-white/25 text-white hover:bg-white/10"
                >
                  {COMPANY.email}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
