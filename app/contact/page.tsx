import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink, Card, Container, Grid, Pill, Section, SectionHeading } from "@/components/ui/primitives";
import { breadcrumbSchema, type Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { COMPANY, SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact | Solyn Global",
  description:
    "Neem contact op met Solyn Global in Tongeren. Voor websites, lokale SEO of om aan te sluiten bij het bedrijvennetwerk.",
  path: "/contact",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Section as="div" size="sm">
        <Container><Breadcrumbs crumbs={crumbs} /></Container>
      </Section>

      <Section as="div" size="sm" className="pt-0">
        <Container>
          <div className="max-w-3xl">
            <Pill tone="accent">Contact</Pill>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Neem contact op
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              U spreekt rechtstreeks met de persoon die aan uw project werkt. Korte lijnen, geen
              tussenlagen.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="gegevens-heading">
        <Container>
          <SectionHeading id="gegevens-heading" title="Contactgegevens" />
          <Grid cols={3} className="mt-10">
            {COMPANY.email ? (
              <Card>
                <h3 className="text-lg font-semibold text-ink">E-mail</h3>
                <p className="mt-2 text-base text-ink-muted">Voor offertes, vragen en aanmeldingen.</p>
                <div className="mt-5">
                  <ButtonLink href={`mailto:${COMPANY.email}`} variant="secondary">
                    {COMPANY.email}
                  </ButtonLink>
                </div>
              </Card>
            ) : null}
            {COMPANY.phone ? (
              <Card>
                <h3 className="text-lg font-semibold text-ink">Telefoon</h3>
                <p className="mt-2 text-base text-ink-muted">Liever meteen iemand spreken?</p>
                <div className="mt-5">
                  <ButtonLink href={`tel:${COMPANY.phone}`} variant="secondary">
                    {COMPANY.phoneDisplay ?? COMPANY.phone}
                  </ButtonLink>
                </div>
              </Card>
            ) : null}
            <Card>
              <h3 className="text-lg font-semibold text-ink">Waar we zitten</h3>
              {/* §8 — locality only. No street address is claimed. */}
              <address className="mt-2 not-italic text-base text-ink-muted">
                {COMPANY.city}{COMPANY.postalCode ? ` ${COMPANY.postalCode}` : ""}<br />
                {COMPANY.region}, {SITE.countryName}
              </address>
              <p className="mt-4 text-sm text-ink-subtle">
                Werkzaam in heel {SITE.primaryRegion} en daarbuiten.
              </p>
            </Card>
          </Grid>
        </Container>
      </Section>

      <Section aria-labelledby="waarvoor-heading">
        <Container>
          <SectionHeading id="waarvoor-heading" title="Waarvoor kunt u ons bereiken?" />
          <Grid cols={3} className="mt-10">
            {[
              { t: "Website of SEO", b: "Vraag een gratis audit aan en we bekijken waar u staat.", href: "/book", cta: "Gratis audit" },
              { t: "Aansluiten als bedrijf", b: "Aanvragen ontvangen van klanten uit uw regio.", href: "/leads", cta: "Meer info" },
              { t: "Een bedrijf zoeken", b: "Op zoek naar een vakman? Start een aanvraag.", href: "/bedrijf-zoeken", cta: "Bedrijf zoeken" },
            ].map((i) => (
              <Card key={i.t}>
                <h3 className="text-lg font-semibold text-ink">{i.t}</h3>
                <p className="mt-2 text-base text-ink-muted">{i.b}</p>
                <div className="mt-5"><ButtonLink href={i.href} variant="secondary">{i.cta}</ButtonLink></div>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>
    </>
  );
}
