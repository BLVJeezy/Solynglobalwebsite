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
import { breadcrumbSchema, type Crumb } from "@/lib/seo/jsonld";
import { COMPANY } from "@/lib/site";

/**
 * Shared by /book and /apply.
 *
 * Production renders the SAME component at both paths, and /pricing redirects
 * to /apply. Both are kept at 200 so no inbound link breaks; /book is the
 * canonical of the pair and the only one in the sitemap.
 */

const AUDIT_INCLUDES = [
  { t: "Technische status", b: "Snelheid, indexeerbaarheid en de fouten die vandaag posities kosten." },
  { t: "Zichtbaarheid", b: "Voor welke zoekopdrachten u vandaag verschijnt — en voor welke niet." },
  { t: "Concurrentie", b: "Wie er in uw regio boven u staat, en waarom." },
  { t: "Google Bedrijfsprofiel", b: "Wat er ontbreekt of verkeerd staat in uw profiel." },
];

export function BookPage({ path }: { path: string }) {
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Gratis audit", path },
  ];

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
            <Pill tone="accent">Gratis en vrijblijvend</Pill>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Vraag een gratis SEO-audit aan
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              U krijgt een concreet overzicht van waar uw website vandaag staat, wat er misgaat en
              waar de grootste winst zit. Geen verkooppraatje — een analyse.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="audit-heading">
        <Container>
          <SectionHeading id="audit-heading" title="Wat de audit bevat" />
          <Grid cols={2} className="mt-10">
            {AUDIT_INCLUDES.map((i) => (
              <Card key={i.t}>
                <h3 className="text-lg font-semibold text-ink">{i.t}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">{i.b}</p>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>

      <Section aria-labelledby="contact-heading">
        <Container width="prose">
          <SectionHeading id="contact-heading" title="Neem contact op" />
          <p className="mt-4 text-lg text-ink-muted">
            Stuur een bericht met uw website en uw vraag, en we bezorgen u de audit.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {COMPANY.email ? (
              <ButtonLink
                href={`mailto:${COMPANY.email}?subject=Aanvraag%20gratis%20SEO-audit`}
                size="lg"
              >
                Mail naar {COMPANY.email}
              </ButtonLink>
            ) : null}
            {COMPANY.phone ? (
              <ButtonLink href={`tel:${COMPANY.phone}`} variant="secondary" size="lg">
                Bel {COMPANY.phoneDisplay ?? COMPANY.phone}
              </ButtonLink>
            ) : null}
          </div>

          <p className="mt-8 text-sm text-ink-subtle">
            Geen jaarcontracten. Maandelijks opzegbaar. We starten met een pilotperiode zodat u
            resultaat ziet voor u zich vastlegt.
          </p>
        </Container>
      </Section>
    </>
  );
}
