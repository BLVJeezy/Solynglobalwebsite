import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ButtonLink,
  Card,
  Container,
  Pill,
  Section,
  SectionHeading,
} from "@/components/ui/primitives";
import { categoriesInOrder } from "@/lib/data/categories";
import { indexableServices, servicesByCategory } from "@/lib/data/services";
import { breadcrumbSchema, type Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { NETWORK_FALLBACK_COPY } from "@/lib/site";

/**
 * §16 — the consumer platform's canonical entry point.
 *
 * §6 invariant 6 — the service taxonomy is rendered as server-side HTML links,
 * not behind a search box. The search input is an enhancement; every service is
 * crawlable and clickable without it.
 */
export const metadata: Metadata = buildMetadata({
  title: "Bedrijf zoeken in Limburg | Vind een lokale vakman | Solyn",
  description:
    "Op zoek naar een lokaal bedrijf in Limburg? Beschrijf wat je nodig hebt en Solyn brengt je in contact met geschikte bedrijven uit je regio. Gratis en vrijblijvend.",
  path: "/bedrijf-zoeken",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Bedrijf zoeken", path: "/bedrijf-zoeken" },
];

const TRUST = [
  { t: "Lokale bedrijven", b: "Vakmensen uit je eigen regio, geen landelijk callcenter." },
  { t: "Eén eenvoudige aanvraag", b: "Je beschrijft één keer wat je nodig hebt." },
  { t: "Snel contact", b: "Bedrijven nemen zelf contact met je op." },
  { t: "Gratis voor de aanvrager", b: "Je betaalt niets om een aanvraag in te dienen." },
];

const STEPS = [
  { n: "01", t: "Vertel wat je nodig hebt", b: "Kies je dienst en beantwoord een paar korte vragen." },
  { n: "02", t: "Wij zoeken geschikte bedrijven", b: "We kijken naar je dienst, je regio en je timing." },
  { n: "03", t: "Je wordt gecontacteerd", b: "Passende bedrijven nemen rechtstreeks contact met je op." },
  { n: "04", t: "Jij kiest", b: "Je vergelijkt en beslist zelf met wie je in zee gaat." },
];

export default function BedrijfZoekenPage() {
  const categories = categoriesInOrder();
  const services = indexableServices();

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <Section as="div" size="sm">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
        </Container>
      </Section>

      {/* ── §17 Consumer hero ─────────────────────────────────────────── */}
      <Section as="div" size="sm" className="pt-0">
        <Container>
          <div className="max-w-3xl">
            <Pill tone="accent">Lokale bedrijven in Limburg</Pill>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Ben jij op zoek naar iemand die je kan helpen?
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Vertel ons wat je nodig hebt. Wij brengen jou in contact met geschikte bedrijven in
              jouw regio, zodat je zo snel mogelijk geholpen kunt worden.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/aanvraag" size="lg">
                Start je aanvraag
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-ink-subtle">Gratis en vrijblijvend.</p>
          </div>

          <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST.map((t) => (
              <li key={t.t}>
                <Card className="h-full">
                  <h2 className="text-base font-semibold text-ink">{t.t}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{t.b}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* ── Taxonomy, fully crawlable ─────────────────────────────────── */}
      <Section tone="surface" aria-labelledby="diensten-heading">
        <Container>
          <SectionHeading
            id="diensten-heading"
            eyebrow="Diensten"
            title="Waar ben je naar op zoek?"
            lede="Kies de dienst die je nodig hebt en start je aanvraag."
          />

          <div className="mt-10 space-y-10">
            {categories.map((cat) => {
              const catServices = servicesByCategory(cat.id).filter((s) => s.seoEnabled);
              if (catServices.length === 0) return null;
              return (
                <div key={cat.id}>
                  <h3 className="text-lg font-semibold text-ink">{cat.name}</h3>
                  <p className="mt-1 text-base text-ink-muted">{cat.blurb}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {catServices.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/${s.slug}`}
                          className="inline-flex min-h-11 items-center rounded-md border border-line bg-canvas px-4 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:text-accent"
                        >
                          {s.displayName}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <p className="mt-10 max-w-prose text-sm text-ink-subtle">
            Staat jouw dienst er niet bij? Start toch je aanvraag — we breiden het aanbod stap voor
            stap uit. Er zijn momenteel {services.length} diensten beschikbaar.
          </p>
        </Container>
      </Section>

      {/* ── How it works ──────────────────────────────────────────────── */}
      <Section aria-labelledby="werkwijze-heading">
        <Container>
          <SectionHeading id="werkwijze-heading" eyebrow="Zo werkt het" title="Van aanvraag tot contact" />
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

      {/* ── Provider acquisition ──────────────────────────────────────── */}
      <Section tone="ink" aria-labelledby="leads-heading">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                id="leads-heading"
                eyebrow="Voor bedrijven"
                title="Zelf aanvragen ontvangen?"
                tone="inverse"
                lede="Geen koude contacten. Concrete aanvragen uit jouw regio, van mensen die je dienst al zoeken."
              />
              <p className="mt-6 text-white/60">{NETWORK_FALLBACK_COPY}</p>
            </div>
            <div className="lg:justify-self-end">
              <ButtonLink href="/leads" variant="inverse" size="lg">
                Meer over aanvragen ontvangen
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
