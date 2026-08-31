import Image from "next/image";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ButtonLink,
  Card,
  Container,
  Grid,
  Pill,
  Section,
} from "@/components/ui/primitives";
import { breadcrumbSchema, type Crumb } from "@/lib/seo/jsonld";

/**
 * Shared by /showcase and /realisaties.
 *
 * Production renders the SAME component for both paths — a live invariant-3
 * duplicate. Rather than 301'ing one away (which would discard whatever equity
 * it holds), both keep returning 200 and /realisaties declares /showcase as its
 * canonical. Only /showcase enters the sitemap.
 */

const SHOWCASE_IMAGES = [
  { src: "/images/showcase-belgomed-DjAtOaDk.webp", name: "Belgomed BV" },
  { src: "/images/showcase-momentumos-VglZWe9s.webp", name: "MomentumOS" },
  { src: "/images/showcase-leplana-CiWT3Lrk.webp", name: "LePlana" },
  { src: "/images/showcase-atelier9-DgKa5TTF.webp", name: "L'atelier 9" },
  { src: "/images/showcase-detailing-DJnKbQnD.webp", name: "Car detailing" },
  { src: "/images/portfolio-riory-1-D1kcOzEA.webp", name: "Riory BV" },
  { src: "/images/portfolio-shefftrades-BL0IY4xW.webp", name: "SheffTrades" },
  { src: "/images/portfolio-1-CE_J2K_i.webp", name: "Realisatie" },
  { src: "/images/portfolio-3-CIJ2wXhr.webp", name: "Realisatie" },
];

export function ShowcasePage({ path }: { path: string }) {
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Showcase", path },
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
          <Pill tone="accent">Showcase</Pill>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Realisaties van Solyn Global
          </h1>
          <p className="mt-6 max-w-prose text-lg text-ink-muted">
            Beelden uit projecten die we opleverden voor bedrijven in Limburg en daarbuiten.
          </p>
        </Container>
      </Section>

      <Section aria-labelledby="showcase-heading">
        <Container>
          <h2 id="showcase-heading" className="sr-only">
            Beeldoverzicht
          </h2>
          <Grid cols={3} as="ul">
            {SHOWCASE_IMAGES.map((img, i) => (
              <Card as="li" key={img.src} className="overflow-hidden p-0">
                <div className="relative aspect-[4/3] bg-raised">
                  <Image
                    src={img.src}
                    alt={`Realisatie voor ${img.name} door Solyn Global`}
                    fill
                    loading={i < 3 ? "eager" : "lazy"}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>

      <Section tone="ink">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Zin om samen iets te bouwen?
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Vraag een gratis SEO-audit aan en ontdek waar de kansen liggen.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/book" variant="inverse" size="lg">
                Gratis SEO-audit aanvragen
              </ButtonLink>
              <ButtonLink
                href="/portfolio"
                variant="ghost"
                size="lg"
                className="border border-white/25 text-white hover:bg-white/10"
              >
                Naar het portfolio
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
