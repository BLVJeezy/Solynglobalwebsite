import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink, Card, Container, Faq, Pill, Section, SectionHeading } from "@/components/ui/primitives";
import { COMPANY_FAQ } from "@/lib/data/faq";
import { breadcrumbSchema, faqSchema, type Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Werkwijze | Hoe een traject bij Solyn Global verloopt",
  description:
    "Van gratis audit tot lancering en rapportage. Hoe een website- en SEO-traject bij Solyn Global concreet verloopt, stap voor stap.",
  path: "/werkwijze",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Werkwijze", path: "/werkwijze" },
];

const STEPS = [
  { n: "01", t: "Gratis SEO-audit", b: "We analyseren uw huidige zichtbaarheid, technische fouten en concurrentie in de regio. U krijgt een concreet overzicht — geen verkooppraatje." },
  { n: "02", t: "Voorstel met vaste prijs", b: "Op basis van de audit maken we een voorstel. U weet wat het kost en wat u krijgt voor we beginnen." },
  { n: "03", t: "Website & SEO-strategie", b: "We bepalen samen welke zoekopdrachten er echt toe doen, en hoe de site daarop wordt gebouwd." },
  { n: "04", t: "Bouw", b: "We bouwen de site en houden u onderweg op de hoogte. U beslist mee over de richting." },
  { n: "05", t: "Lancering & Google Bedrijfsprofiel", b: "De site gaat live, technisch correct opgeleverd, met uw Bedrijfsprofiel mee geoptimaliseerd." },
  { n: "06", t: "Groei & rapportage", b: "We volgen posities, verkeer en aanvragen op en sturen bij waar nodig." },
];

export default function WerkwijzePage() {
  const faq = [...COMPANY_FAQ];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faq)!]} />
      <Section as="div" size="sm">
        <Container><Breadcrumbs crumbs={crumbs} /></Container>
      </Section>

      <Section as="div" size="sm" className="pt-0">
        <Container>
          <div className="max-w-3xl">
            <Pill tone="accent">Werkwijze</Pill>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Hoe een traject bij ons verloopt
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Zes stappen, van eerste analyse tot doorlopende opvolging. Geen verrassingen onderweg.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="stappen-heading">
        <Container>
          <h2 id="stappen-heading" className="sr-only">De stappen</h2>
          <ol className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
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

      <Section aria-labelledby="faq-heading">
        <Container width="prose">
          <SectionHeading id="faq-heading" title="Veelgestelde vragen" />
          <div className="mt-8"><Faq items={faq} /></div>
        </Container>
      </Section>

      <Section tone="ink">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Klaar voor stap één?</h2>
            <p className="mt-4 text-lg text-white/70">De audit is gratis en vrijblijvend.</p>
            <div className="mt-8"><ButtonLink href="/book" variant="inverse" size="lg">Gratis SEO-audit aanvragen</ButtonLink></div>
          </div>
        </Container>
      </Section>
    </>
  );
}
