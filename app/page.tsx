import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ButtonLink,
  Card,
  Container,
  Faq,
  Grid,
  Pill,
  Section,
  SectionHeading,
} from "@/components/ui/primitives";
import { featuredCases } from "@/lib/data/cases";
import { COMPANY_FAQ } from "@/lib/data/faq";
import { indexableServices } from "@/lib/data/services";
import { faqSchema } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { COMPANY, NETWORK_FALLBACK_COPY, SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  // Title and description preserved from the live site — they carry the
  // existing click-through and keyword relevance (§5).
  title: "Webdesign & SEO Bureau Bilzen, Tongeren, Limburg | Solyn Global",
  description:
    "Website laten maken of Google Bedrijfsprofiel optimaliseren in Limburg? Solyn Global helpt KMO's in Tongeren, Bilzen, Hasselt en heel Limburg hoger scoren op Google.",
  path: "/",
});

const SERVICES = [
  {
    title: "Website laten maken",
    href: "/website-laten-maken",
    body: "Een snelle, professionele website die op elk scherm werkt en gebouwd is om aanvragen op te leveren — niet alleen om er goed uit te zien.",
  },
  {
    title: "Lokale SEO",
    href: "/seo-bureau",
    body: "Beter gevonden worden in uw eigen regio: on-page optimalisatie, technische SEO en een Google Bedrijfsprofiel dat effectief in de kaart verschijnt.",
  },
  {
    title: "Google Bedrijfsprofiel",
    href: "/seo-bureau",
    body: "Uw profiel volledig ingevuld, correct gecategoriseerd en actief onderhouden, zodat u opduikt bij zoekopdrachten in uw buurt.",
  },
  {
    title: "Maatwerk & software",
    href: "/maatwerk-software",
    body: "Wanneer een standaardwebsite niet volstaat: maatwerktoepassingen, MVP's en interne tools.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Gratis SEO-audit",
    body: "We analyseren uw huidige zichtbaarheid, technische fouten en concurrentie in uw regio. U krijgt een concreet overzicht — geen verkooppraatje.",
  },
  {
    step: "02",
    title: "Website & SEO-strategie",
    body: "We bepalen samen welke zoekopdrachten er echt toe doen voor uw zaak, en hoe de website daarop wordt gebouwd.",
  },
  {
    step: "03",
    title: "Lancering & Google Bedrijfsprofiel",
    body: "De site gaat live, wordt technisch correct opgeleverd en uw Google Bedrijfsprofiel wordt mee geoptimaliseerd.",
  },
  {
    step: "04",
    title: "Groei & rapportage",
    body: "We volgen posities, verkeer en aanvragen op, en sturen bij waar het nodig is. U ziet wat er gebeurt.",
  },
];

export default function HomePage() {
  const cases = featuredCases(3);
  const services = indexableServices().slice(0, 6);
  const faq = [...COMPANY_FAQ];

  return (
    <>
      <JsonLd data={faqSchema(faq)!} />

      {/* ── 02 Hero (§15) ─────────────────────────────────────────────── */}
      <Section as="div" size="lg" className="relative overflow-hidden">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Pill tone="accent">SEO &amp; webdesign voor Belgische KMO&apos;s</Pill>

              {/*
                H1 preserved from the live site. It carries the primary
                commercial keyword ("website laten maken in Limburg") plus the
                outcome framing the specification asks for in §15. Replacing it
                with the spec's example H1 would have dropped both "Limburg" and
                "Google" from the page's strongest signal (§5).
              */}
              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl lg:text-6xl">
                Website laten maken in Limburg. Wij ranken uw bedrijf hoger op Google.
              </h1>

              <p className="mt-6 max-w-xl text-lg text-ink-muted">
                Solyn Global bouwt snelle websites en SEO-strategieën waarmee bedrijven beter
                gevonden worden in Google en meer aanvragen genereren.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/book" size="lg">
                  Gratis SEO-audit aanvragen
                </ButtonLink>
                <ButtonLink href="/portfolio" variant="secondary" size="lg">
                  Bekijk ons werk
                </ButtonLink>
              </div>

              <p className="mt-5 text-sm text-ink-subtle">
                Geen jaarcontracten. Maandelijks opzegbaar.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-raised">
                <Image
                  src="/images/showcase-momentumos-VglZWe9s.webp"
                  alt="Voorbeeld van een door Solyn Global opgeleverde website"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── 03 Trust ──────────────────────────────────────────────────── */}
      <Section tone="surface" size="sm" aria-labelledby="trust-heading">
        <Container>
          <h2 id="trust-heading" className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-subtle">
            Bedrijven die met Solyn werken
          </h2>
          <ul className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            {["Belgomed BV", "Riory BV", "L'atelier 9", "SheffTrades", "LePlana", "MomentumOS"].map(
              (name) => (
                <li key={name} className="text-lg font-medium text-ink-muted">
                  {name}
                </li>
              ),
            )}
          </ul>
        </Container>
      </Section>

      {/* ── 04 Services ───────────────────────────────────────────────── */}
      <Section aria-labelledby="diensten-heading">
        <Container>
          <SectionHeading
            id="diensten-heading"
            eyebrow="Diensten"
            title="Websites die resultaat boeken"
            lede="Wij bouwen niet alleen de site. We zorgen dat mensen ze vinden."
          />
          <Grid cols={2} className="mt-10">
            {SERVICES.map((s) => (
              <Card key={s.title} interactive>
                <h3 className="text-xl font-semibold text-ink">
                  <Link href={s.href} className="hover:text-accent">
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">{s.body}</p>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>

      {/* ── 05 Process ────────────────────────────────────────────────── */}
      <Section tone="raised" aria-labelledby="werkwijze-heading">
        <Container>
          <SectionHeading
            id="werkwijze-heading"
            eyebrow="Werkwijze"
            title="Van onzichtbaar naar pagina 1 van Google"
            lede="Vier stappen. Geen verrassingen onderweg."
          />
          <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p) => (
              <li key={p.step}>
                <Card className="h-full">
                  <span className="text-sm font-semibold tabular-nums text-accent">{p.step}</span>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">{p.body}</p>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ── 06 Cases ──────────────────────────────────────────────────── */}
      <Section aria-labelledby="cases-heading">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="cases-heading" eyebrow="Cases" title="Bekijk ons werk" />
            <ButtonLink href="/portfolio" variant="secondary">
              Volledig portfolio
            </ButtonLink>
          </div>
          <Grid cols={3} as="ul" className="mt-10">
            {cases.map((c) => (
              <Card as="li" key={c.id} className="overflow-hidden p-0" interactive>
                <div className="relative aspect-[16/10] border-b border-line bg-raised">
                  <Image
                    src={c.image}
                    alt={`Website van ${c.name}, gebouwd door Solyn Global`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-ink">{c.name}</h3>
                  {/* Rendered only when a real, verified summary exists (§54). */}
                  {c.summary ? (
                    <p className="mt-2 text-base text-ink-muted">{c.summary}</p>
                  ) : null}
                </div>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>

      {/* ── 08 Local SEO (§8 — Tongeren as the primary entity) ────────── */}
      <Section tone="surface" aria-labelledby="lokaal-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                id="lokaal-heading"
                eyebrow="Lokale SEO"
                title="Lokale SEO die écht werkt"
                lede={`Wij zitten in ${SITE.primaryCity}. We kennen de regio, de concurrentie en hoe lokaal zoekgedrag hier werkt.`}
              />
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
                De meeste zoekopdrachten met een lokale intentie eindigen bij een bedrijf uit de
                buurt. Wie in de kaartresultaten staat, wordt gebeld. Wie er niet staat, bestaat
                niet voor die zoeker. Daar draait lokale SEO om.
              </p>
              <div className="mt-8">
                <ButtonLink href="/seo-bureau">Meer over onze SEO-aanpak</ButtonLink>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                Webdesign per gemeente
              </h3>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
                {[
                  { href: "/webdesign-tongeren", label: "Tongeren" },
                  { href: "/webdesign-bilzen", label: "Bilzen" },
                  { href: "/webdesign-hoeselt", label: "Hoeselt" },
                  { href: "/webdesign-borgloon", label: "Borgloon" },
                  { href: "/webdesign-riemst", label: "Riemst" },
                  { href: "/webdesign-sint-truiden", label: "Sint-Truiden" },
                  { href: "/webdesign-hasselt", label: "Hasselt" },
                  { href: "/webdesign-zuid-limburg", label: "Zuid-Limburg" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-base text-ink-muted underline-offset-4 hover:text-accent hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-ink-subtle">
                Solyn Global is gevestigd in {SITE.primaryCity}. De andere gemeenten zijn
                servicegebieden, geen vestigingen.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── 09 Consumer matching (§16) ────────────────────────────────── */}
      <Section tone="ink" aria-labelledby="matching-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                id="matching-heading"
                eyebrow="Voor particulieren"
                title="Op zoek naar een lokaal bedrijf?"
                tone="inverse"
                lede="Wij brengen jou in contact met de juiste bedrijven, zodat jij zo snel mogelijk geholpen kunt worden."
              />
              <p className="mt-6 max-w-xl text-white/60">{NETWORK_FALLBACK_COPY}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/bedrijf-zoeken" variant="inverse" size="lg">
                  Ik zoek een bedrijf
                </ButtonLink>
                <ButtonLink
                  href="/leads"
                  size="lg"
                  className="border border-white/25 bg-transparent text-white hover:bg-white/10"
                  variant="ghost"
                >
                  Aanvragen ontvangen als bedrijf
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-5">
              <ul className="grid grid-cols-2 gap-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/${s.slug}`}
                      className="flex min-h-12 items-center rounded-md border border-white/15 px-4 text-sm font-medium text-white/85 transition-colors hover:border-white/35 hover:text-white"
                    >
                      {s.displayName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── 10 Founder ────────────────────────────────────────────────── */}
      <Section aria-labelledby="founder-heading">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-4 lg:col-span-3">
              <div className="relative aspect-square overflow-hidden rounded-xl border border-line bg-raised">
                <Image
                  src="/images/jason-founder.webp"
                  alt={
                    COMPANY.founderFirstName
                      ? `${COMPANY.founderFirstName}, oprichter van Solyn Global`
                      : "Oprichter van Solyn Global"
                  }
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-8 lg:col-span-9">
              <SectionHeading
                id="founder-heading"
                eyebrow="Direct contact"
                title="Geen callcenter. Geen accountmanager die u nooit ziet."
              />
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
                U spreekt rechtstreeks met de persoon die aan uw project werkt. Korte lijnen,
                duidelijke afspraken en een aanspreekpunt dat uw dossier kent.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {COMPANY.email ? (
                  <ButtonLink href={`mailto:${COMPANY.email}`} variant="secondary">
                    {COMPANY.email}
                  </ButtonLink>
                ) : null}
                {COMPANY.phone ? (
                  <ButtonLink href={`tel:${COMPANY.phone}`} variant="secondary">
                    {COMPANY.phoneDisplay ?? COMPANY.phone}
                  </ButtonLink>
                ) : null}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── 11 Offer ──────────────────────────────────────────────────── */}
      <Section tone="raised" aria-labelledby="aanbod-heading">
        <Container>
          <SectionHeading
            id="aanbod-heading"
            eyebrow="Aanbod"
            title="Geen vaste pakketten. Een voorstel op maat van uw project."
            lede="Wat u nodig heeft hangt af van uw sector, uw concurrentie en waar u vandaag staat. Daarom starten we altijd met een audit."
          />
          <Grid cols={3} className="mt-10">
            {[
              {
                t: "Vaste prijs vooraf",
                b: "U weet wat het kost voor we beginnen. Geen verborgen kosten achteraf.",
              },
              {
                t: "Maandelijks opzegbaar",
                b: "Geen jaarcontracten. We starten met een pilotperiode zodat u resultaat ziet voor u zich vastlegt.",
              },
              {
                t: "Oplevering in 7 tot 14 dagen",
                b: "Na de kickoff, afhankelijk van de scope en hoe snel content wordt aangeleverd.",
              },
            ].map((i) => (
              <Card key={i.t}>
                <h3 className="text-lg font-semibold text-ink">{i.t}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">{i.b}</p>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>

      {/* ── 12 FAQ ────────────────────────────────────────────────────── */}
      <Section aria-labelledby="faq-heading">
        <Container width="prose">
          <SectionHeading id="faq-heading" eyebrow="Veelgestelde vragen" title="Vragen? Antwoorden." />
          <div className="mt-8">
            <Faq items={faq} />
          </div>
        </Container>
      </Section>

      {/* ── 13 Closing CTA ────────────────────────────────────────────── */}
      <Section tone="surface" aria-labelledby="cta-heading">
        <Container>
          <div className="rounded-xl border border-line bg-canvas px-6 py-12 text-center md:px-12 md:py-16">
            <h2 id="cta-heading" className="text-3xl font-semibold text-ink md:text-4xl">
              Meer klanten starten met gevonden worden.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-muted">
              Vraag een gratis SEO-audit aan. U krijgt een concreet beeld van waar u staat en wat
              er te winnen valt.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/book" size="lg">
                Gratis SEO-audit aanvragen
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Contact opnemen
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
