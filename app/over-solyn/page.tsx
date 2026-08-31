import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink, Container, Pill, Prose, Section, SectionHeading } from "@/components/ui/primitives";
import { breadcrumbSchema, type Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { AREAS_SERVED, COMPANY, SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Over Solyn Global | SEO en webdesign uit Tongeren",
  description:
    "Solyn Global is een SEO- en webdesignbureau uit Tongeren dat werkt voor KMO's en zelfstandigen in Limburg. Korte lijnen, geen jaarcontracten.",
  path: "/over-solyn",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Over Solyn", path: "/over-solyn" },
];

export default function OverSolynPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Section as="div" size="sm">
        <Container><Breadcrumbs crumbs={crumbs} /></Container>
      </Section>

      <Section as="div" size="sm" className="pt-0">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Pill tone="accent">Over Solyn</Pill>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
                Een bureau uit {SITE.primaryCity}, voor bedrijven uit de regio
              </h1>
              <div className="mt-6">
                <Prose>
                  <p>
                    Solyn Global bouwt websites en werkt aan lokale vindbaarheid voor KMO&apos;s en
                    zelfstandigen. Geen callcenter, geen accountmanager die u nooit ziet — u spreekt
                    rechtstreeks met de persoon die aan uw project werkt.
                  </p>
                  <p>
                    We zijn gevestigd in {SITE.primaryCity} en werken voor bedrijven in heel{" "}
                    {SITE.primaryRegion} en daarbuiten. Dat we de regio kennen is geen marketingzin:
                    het bepaalt welke zoekopdrachten er echt toe doen en wie uw concurrentie is.
                  </p>
                </Prose>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-square overflow-hidden rounded-xl border border-line bg-raised">
                <Image
                  src="/images/jason-founder.webp"
                  alt={COMPANY.founderFirstName ? `${COMPANY.founderFirstName}, oprichter van Solyn Global` : "Oprichter van Solyn Global"}
                  fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="werkgebied-heading">
        <Container>
          <SectionHeading id="werkgebied-heading" title="Werkgebied" lede="Waar we actief zijn — en wat dat betekent." />
          <ul className="mt-8 flex flex-wrap gap-2">
            {AREAS_SERVED.map((a) => (<li key={a.name}><Pill>{a.name}</Pill></li>))}
          </ul>
          {/* §8 — service areas are never presented as offices. */}
          <p className="mt-6 max-w-prose text-sm text-ink-subtle">
            Solyn Global heeft één vestiging: {COMPANY.city}
            {COMPANY.postalCode ? ` (${COMPANY.postalCode})` : ""}. De andere genoemde gemeenten zijn
            servicegebieden, geen kantoren.
          </p>
        </Container>
      </Section>

      <Section tone="ink">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Even kennismaken?</h2>
            <p className="mt-4 text-lg text-white/70">De audit is gratis en verplicht u tot niets.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book" variant="inverse" size="lg">Gratis SEO-audit aanvragen</ButtonLink>
              <ButtonLink href="/contact" variant="ghost" size="lg" className="border border-white/25 text-white hover:bg-white/10">Contact</ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
