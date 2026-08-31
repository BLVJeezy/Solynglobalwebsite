import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink, Card, Container, Grid, Pill, Section, SectionHeading } from "@/components/ui/primitives";
import { breadcrumbSchema, type Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

/**
 * §12 — the business-side services hub. Exists so every commercial page has a
 * parent in the link graph rather than hanging off the footer alone (§39).
 */
export const metadata: Metadata = buildMetadata({
  title: "Diensten | Webdesign, SEO en maatwerk | Solyn Global",
  description:
    "Alle diensten van Solyn Global: websites laten maken, lokale SEO, Google Bedrijfsprofiel, MVP development en maatwerk software voor KMO's in Limburg.",
  path: "/diensten",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Diensten", path: "/diensten" },
];

const GROUPS = [
  {
    title: "Website & webdesign",
    items: [
      { href: "/webdesign-bureau", t: "Webdesign bureau", b: "Professionele websites voor KMO's en zelfstandigen." },
      { href: "/website-laten-maken", t: "Website laten maken", b: "Vaste prijs, oplevering in 7 tot 14 dagen." },
      { href: "/creation-site-web", t: "Création site web (FR)", b: "Onze webdesigndienst in het Frans." },
      { href: "/web-development-company", t: "Web development (EN)", b: "Our web development service in English." },
    ],
  },
  {
    title: "SEO & vindbaarheid",
    items: [
      { href: "/seo-bureau", t: "SEO bureau", b: "Technische SEO, lokale SEO en Google Bedrijfsprofiel." },
      { href: "/webdesign-zuid-limburg", t: "Webdesign Zuid-Limburg", b: "Onze thuisregio, per gemeente uitgewerkt." },
      { href: "/kennisbank", t: "Kennisbank", b: "Uitleg over lokale SEO, zonder jargon." },
    ],
  },
  {
    title: "Software & startups",
    items: [
      { href: "/startup-website", t: "Startup website", b: "Snel live met een site die meegroeit." },
      { href: "/mvp-development", t: "MVP development", b: "Van idee naar een werkend product om te testen." },
      { href: "/maatwerk-software", t: "Maatwerk software", b: "Interne tools, koppelingen en automatisering." },
    ],
  },
];

export default function DienstenPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Section as="div" size="sm">
        <Container><Breadcrumbs crumbs={crumbs} /></Container>
      </Section>

      <Section as="div" size="sm" className="pt-0">
        <Container>
          <div className="max-w-3xl">
            <Pill tone="accent">Diensten</Pill>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Wat we doen
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Websites, vindbaarheid en software voor bedrijven die willen groeien in hun eigen regio.
            </p>
          </div>
        </Container>
      </Section>

      {GROUPS.map((g, i) => (
        <Section key={g.title} tone={i % 2 === 0 ? "surface" : "canvas"} aria-labelledby={`g-${i}`}>
          <Container>
            <SectionHeading id={`g-${i}`} title={g.title} />
            <Grid cols={2} as="ul" className="mt-10">
              {g.items.map((item) => (
                <Card as="li" key={item.href} interactive>
                  <h3 className="text-lg font-semibold text-ink">
                    <Link href={item.href} className="hover:text-accent">{item.t}</Link>
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">{item.b}</p>
                </Card>
              ))}
            </Grid>
          </Container>
        </Section>
      ))}

      <Section tone="ink">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Niet zeker wat u nodig heeft?</h2>
            <p className="mt-4 text-lg text-white/70">
              Start met de gratis audit. Daaruit blijkt meestal vanzelf waar de winst zit.
            </p>
            <div className="mt-8"><ButtonLink href="/book" variant="inverse" size="lg">Gratis SEO-audit aanvragen</ButtonLink></div>
          </div>
        </Container>
      </Section>
    </>
  );
}
